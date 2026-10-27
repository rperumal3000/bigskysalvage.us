const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require('node:path').join(__dirname, '../site-core.js'), 'utf8');
const begin = source.indexOf('  function initChat(');
const end = source.indexOf('\n\n  window.pilotcoreYardConfig', begin);
const widget = source.slice(begin, end);

function element() {
  const node = {children: [], handlers: {}, hidden: false, disabled: false,
    appendChild(child) {this.children.push(child);},
    addEventListener(event, fn) {this.handlers[event] = fn;}, setAttribute() {}};
  Object.defineProperty(node, 'textContent', {get() {return this.text || '';}, set(value) {this.text = value; this.children = [];}});
  return node;
}

function setup(unauthorized = false) {
  const button = element(), chat = element(), close = element(), start = element(), compose = element(), messages = element();
  chat.hidden = true;
  const heading = {firstChild: {textContent: 'Support'}};
  chat.querySelector = selector => selector === 'header' ? heading : close;
  const nodes = {'#chat-start': start, '#chat-compose': compose, '#chat-messages': messages};
  const timers = new Map(); let nextTimer = 0;
  const state = {rows: [{body_text: 'Need an engine', direction: 'inbound'}], token: 'test-session', requests: []};
  const context = {API: 'https://api.example.test', SITE: 'https://www.bigskysalvage.us',
    document: {hidden: false, querySelector: key => nodes[key], createElement: element},
    window: {setInterval(fn, milliseconds) {assert.equal(milliseconds, 5000); timers.set(++nextTimer, fn); return nextTimer;}, clearInterval(id) {timers.delete(id);}},
    localStorage: {getItem() {return state.token;}, setItem(_, value) {state.token = value;}, removeItem() {state.token = '';}},
    fetch: async (url, options) => {state.requests.push({url, options});
      if (url.includes('/configuration')) return {ok: true, json: async () => ({team_name: 'Big Sky Sales Team3'})};
      return {ok: !unauthorized, status: unauthorized ? 401 : 200, json: async () => ({messages: state.rows})};
    }};
  vm.runInNewContext('(' + widget + ')', context)(button, chat);
  return {button, chat, close, start, compose, messages, state, timers, heading};
}

const settle = () => new Promise(resolve => setImmediate(resolve));

test('an open visitor chat polls and displays a staff reply without another visitor message', async () => {
  const page = setup();
  page.button.handlers.click(); await settle();
  assert.equal(page.messages.children.length, 1);
  assert.equal(page.timers.size, 1);
  assert.equal(page.heading.firstChild.textContent, 'Big Sky Sales Team3 Customer Support ');
  page.state.rows = [...page.state.rows, {body_text: 'The team can help with that engine', direction: 'outbound'}];
  [...page.timers.values()][0](); await settle();
  assert.equal(page.messages.children[1].textContent, 'The team can help with that engine');
  assert.equal(page.state.requests.filter(r => r.options?.method === 'POST').length, 0);
  page.close.handlers.click();
  assert.equal(page.timers.size, 0);
});

test('an invalid visitor session returns to contact details and stops polling', async () => {
  const page = setup(true);
  page.button.handlers.click(); await settle();
  assert.equal(page.state.token, '');
  assert.equal(page.start.hidden, false);
  assert.equal(page.compose.hidden, true);
  assert.equal(page.timers.size, 0);
});
