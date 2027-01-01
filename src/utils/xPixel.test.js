import { createPixelClient, PIXEL_ID, INQUIRY_EVENT_ID, PREFERENCE_KEY } from './xPixel';

function setup(hostname = 'www.yumearc.com', gpc = false) {
  const data = new Map();
  const env = {
    location: { hostname, protocol: 'https:', reload: jest.fn() },
    navigator: { globalPrivacyControl: gpc },
    localStorage: { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) },
    document: document.implementation.createHTMLDocument(),
  };
  const client = createPixelClient(env);
  return { env, client, data };
}

test('does not load or send anything before consent or after decline', () => {
  const { env, client } = setup();
  client.sync();
  expect(client.trackInquiry()).toBe(false);
  client.choose('declined');
  client.sync();
  expect(client.trackInquiry()).toBe(false);
  expect(env.twq).toBeUndefined();
  expect(env.document.querySelector('script')).toBeNull();
});
test('acceptance initializes once and sends only the configured inquiry event with no personal fields', () => {
  const { env, client } = setup();
  client.choose('accepted');
  client.sync();
  client.sync();
  expect(env.document.querySelectorAll('script')).toHaveLength(1);
  expect(env.document.querySelector('script').src).toBe('https://static.ads-twitter.com/uwt.js');
  expect(env.twq.queue.map(x => Array.from(x))).toEqual([['config', PIXEL_ID]]);
  expect(client.trackInquiry()).toBe(true);
  expect(env.twq.queue.map(x => Array.from(x))).toEqual([['config', PIXEL_ID], ['event', INQUIRY_EVENT_ID, {}]]);
  client.choose('declined');
  expect(env.location.reload).toHaveBeenCalledTimes(1);
  expect(client.trackInquiry()).toBe(false);
  expect(env.twq.queue).toHaveLength(2);
});
test('production consent persists and another tab withdrawing blocks future events', () => {
  const { env, client, data } = setup();
  client.choose('accepted');
  data.set(PREFERENCE_KEY, JSON.stringify({ value: 'declined', expires: Date.now() + 3000 }));
  client.sync();
  expect(env.location.reload).toHaveBeenCalledTimes(1);
  expect(client.trackInquiry()).toBe(false);
});
test('preview and localhost never send real ads events', () => {
  for (const hostname of ['preview.vercel.app', 'localhost']) {
    const { env, client } = setup(hostname);
    client.choose('accepted');
    expect(client.preference()).toBe('accepted');
    expect(client.trackInquiry()).toBe(false);
    expect(env.document.querySelector('script')).toBeNull();
  }
});
test('GPC overrides even a stored accepted choice, and expired choices are not accepted', () => {
  const { env, client, data } = setup('www.yumearc.com', true);
  data.set(PREFERENCE_KEY, JSON.stringify({ value: 'accepted', expires: Date.now() + 3000 }));
  client.sync();
  expect(client.preference()).toBe('declined');
  expect(client.trackInquiry()).toBe(false);
  env.navigator.globalPrivacyControl = false;
  data.set(PREFERENCE_KEY, JSON.stringify({ value: 'accepted', expires: Date.now() - 1 }));
  client.sync();
  expect(client.preference()).toBeNull();
  expect(env.twq).toBeUndefined();
});
test('blocked browser storage still allows a document-only rejection or acceptance', () => {
  const { env, client } = setup();
  env.localStorage.setItem = () => { throw new Error('blocked'); };
  client.choose('accepted');
  expect(client.preference()).toBe('accepted');
  client.choose('declined');
  expect(client.preference()).toBe('declined');
  expect(env.location.reload).toHaveBeenCalledTimes(1);
});
