import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from 'emailjs-com';
import { ContextAPI } from '../GlobalProvider/ContextAPI';
import { trackCommissionInquiry } from '../utils/xPixel';
import CommissionForm from './ComissionForm';

jest.mock('emailjs-com', () => ({ send: jest.fn() }));
jest.mock('../utils/xPixel', () => ({ trackCommissionInquiry: jest.fn() }));
jest.mock('../components/Campaign', () => ({ useSale: () => ({ phase: 'ended' }) }));
global.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
beforeEach(() => {
  jest.clearAllMocks();
  host = document.createElement('div');
  document.body.append(host);
  root = createRoot(host);
  act(() => root.render(<ContextAPI.Provider value={{ isFormOpen: false, setIsFormOpen: jest.fn() }}><CommissionForm/></ContextAPI.Provider>));
});
afterEach(() => { act(() => root.unmount()); host.remove(); });
function fill(name, value) {
  const field = host.querySelector('[name="' + name + '"]');
  const proto = field.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(field, value);
  act(() => field.dispatchEvent(new Event('input', {bubbles:true})));
}
function validForm() {
  fill('name','Example Creator');
  fill('email','test@example.invalid');
  fill('commissionType','Custom model');
  fill('idea','Example concept');
}
function submit() {
  host.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}
test('invalid submissions never send email or count an inquiry', () => {
  act(submit);
  expect(emailjs.send).not.toHaveBeenCalled();
  expect(trackCommissionInquiry).not.toHaveBeenCalled();
});
test('a successful submission counts once, only after successful email delivery', async () => {
  let resolve;
  emailjs.send.mockImplementation(() => new Promise(r => { resolve = r; }));
  validForm();
  act(() => { submit(); submit(); });
  expect(emailjs.send).toHaveBeenCalledTimes(1);
  expect(trackCommissionInquiry).not.toHaveBeenCalled();
  await act(async () => resolve());
  expect(trackCommissionInquiry).toHaveBeenCalledTimes(1);
  expect(trackCommissionInquiry).toHaveBeenCalledWith();
  expect(host.textContent).toContain('Your request has been sent');
});
test('failed submissions never count a conversion', async () => {
  emailjs.send.mockRejectedValue(new Error('offline'));
  validForm();
  await act(async () => submit());
  expect(emailjs.send).toHaveBeenCalledTimes(1);
  expect(trackCommissionInquiry).not.toHaveBeenCalled();
  expect(host.textContent).toContain('could not be sent');
});
