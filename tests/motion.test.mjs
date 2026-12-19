import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initMotion } from '../src/utils/motion.ts';

function environment({ reduced = false, unsupported = false, fail = false } = {}) {
  const events = {};
  const classes = new Set();
  const preference = {
    matches: reduced,
    addEventListener: (_, callback) => (events.preference = callback),
  };
  class Item {
    constructor(top) {
      this.top = top;
      this.dataset = { reveal: '' };
    }
    getBoundingClientRect() {
      return { top: this.top };
    }
    closest() {
      return this;
    }
  }
  const items = [new Item(100), new Item(1400)];
  const observed = new Set();
  class Observer {
    constructor(callback) {
      if (fail) throw new Error('Unavailable');
      events.intersect = callback;
    }
    observe(item) {
      observed.add(item);
    }
    unobserve(item) {
      observed.delete(item);
    }
    disconnect() {
      observed.clear();
    }
  }
  globalThis.Element = Item;
  globalThis.IntersectionObserver = Observer;
  globalThis.window = {
    innerHeight: 800,
    matchMedia: () => preference,
    ...(unsupported ? {} : { IntersectionObserver: Observer }),
  };
  globalThis.document = {
    documentElement: {
      classList: {
        contains: (name) => classes.has(name),
        add: (name) => classes.add(name),
        remove: (name) => classes.delete(name),
      },
    },
    querySelectorAll: () => items,
    addEventListener: (name, callback) => (events[name] = callback),
  };
  return { items, observed, events, classes, preference };
}

test('only offscreen content is pending, then revealed once on intersection', () => {
  const state = environment();
  initMotion();
  assert.equal(state.items[0].dataset.reveal, 'visible');
  assert.equal(state.items[1].dataset.reveal, 'pending');
  assert.equal(state.observed.size, 1);
  state.events.intersect([{ target: state.items[1], isIntersecting: true }]);
  assert.equal(state.items[1].dataset.reveal, 'visible');
  assert.equal(state.observed.size, 0);
});

test('keyboard focus reveals a pending project immediately', () => {
  const state = environment();
  initMotion();
  state.events.focusin({ target: state.items[1] });
  assert.equal(state.items[1].dataset.reveal, 'visible');
});

for (const option of ['reduced', 'unsupported']) {
  test(`${option}: all content keeps its visible default`, () => {
    const state = environment({ [option]: true });
    initMotion();
    assert.equal(state.classes.size, 0);
    assert.ok(state.items.every((item) => item.dataset.reveal === ''));
  });
}

test('changing to reduced motion reveals all content and disconnects', () => {
  const state = environment();
  initMotion();
  state.preference.matches = true;
  state.events.preference();
  assert.ok(state.items.every((item) => item.dataset.reveal === 'visible'));
  assert.equal(state.observed.size, 0);
  assert.equal(state.classes.size, 0);
});

test('observer failure leaves no hidden content', () => {
  const state = environment({ fail: true });
  initMotion();
  assert.ok(state.items.every((item) => item.dataset.reveal === 'visible'));
  assert.equal(state.classes.size, 0);
});

test('repeated initialization does not hide already revealed content', () => {
  const state = environment();
  initMotion();
  state.events.intersect([{ target: state.items[1], isIntersecting: true }]);
  initMotion();
  assert.equal(state.items[1].dataset.reveal, 'visible');
});
