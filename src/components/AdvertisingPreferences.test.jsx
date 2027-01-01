import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import AdvertisingPreferences from './AdvertisingPreferences';
import { PREFERENCE_KEY, PREFERENCES_EVENT } from '../utils/xPixel';

global.IS_REACT_ACT_ENVIRONMENT = true;
let host, root;
beforeEach(() => {
  localStorage.clear();
  host = document.createElement('div');
  document.body.append(host);
  root = createRoot(host);
  act(() => root.render(<AdvertisingPreferences/>));
});
afterEach(() => { act(() => root.unmount()); host.remove(); localStorage.clear(); });
test('both choices are available and decline dismisses without loading X', () => {
  const [decline, allow] = host.querySelectorAll('button');
  expect(decline.textContent).toBe('Decline');
  expect(allow.textContent).toBe('Allow');
  expect(document.getElementById('ya-x-pixel')).toBeNull();
  act(() => decline.click());
  expect(host.querySelector('section')).toBeNull();
  expect(JSON.parse(localStorage.getItem(PREFERENCE_KEY)).value).toBe('declined');
  expect(document.getElementById('ya-x-pixel')).toBeNull();
  act(() => window.dispatchEvent(new Event(PREFERENCES_EVENT)));
  expect(host.textContent).toContain('Current choice: Declined');
  act(() => host.querySelectorAll('button')[1].click());
  expect(JSON.parse(localStorage.getItem(PREFERENCE_KEY)).value).toBe('accepted');
  // Test/preview hostname is deliberately never allowed to contact X.
  expect(document.getElementById('ya-x-pixel')).toBeNull();
});
