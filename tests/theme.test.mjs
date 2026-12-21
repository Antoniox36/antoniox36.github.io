import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(
  new URL('../src/components/common/ThemeScript.astro', import.meta.url),
  'utf8',
).match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
function environment({ dark = false, stored = null, blocked = false } = {}) {
  const events = {};
  const root = { dataset: {}, style: {} };
  const media = {
    matches: dark,
    addEventListener: (_, fn) => {
      events.system = fn;
    },
  };
  const element = (dataset) => ({
    dataset,
    hidden: true,
    disabled: false,
    attributes: {},
    setAttribute(key, value) {
      this.attributes[key] = value;
    },
    addEventListener(_, fn) {
      this.click = fn;
    },
  });
  const toggle = element({ light: 'Activar tema claro', dark: 'Activar tema oscuro' });
  const reset = element({ active: 'Tema del sistema activo', reset: 'Usar tema del sistema' });
  let mounted = false;
  const storage = {
    value: stored,
    getItem() {
      if (blocked) throw Error();
      return this.value;
    },
    setItem(_, value) {
      if (blocked) throw Error();
      this.value = value;
    },
    removeItem() {
      if (blocked) throw Error();
      this.value = null;
    },
  };
  runInNewContext(source, {
    localStorage: storage,
    document: {
      documentElement: root,
      getElementById: (id) => (mounted ? (id === 'theme-toggle' ? toggle : reset) : null),
      addEventListener: (_, fn) => {
        events.mount = fn;
      },
    },
    window: {
      matchMedia: () => media,
      addEventListener: (_, fn) => {
        events.storage = fn;
      },
    },
  });
  return {
    root,
    media,
    storage,
    toggle,
    reset,
    events,
    mount() {
      mounted = true;
      events.mount();
    },
  };
}

test('system theme applies before controls exist and tracks OS changes', () => {
  const e = environment({ dark: true });
  assert.equal(e.root.dataset.theme, 'dark');
  assert.equal(e.root.style.colorScheme, 'dark');
  e.mount();
  assert.equal(e.toggle.hidden, false);
  assert.equal(e.reset.disabled, true);
  e.media.matches = false;
  e.events.system();
  assert.equal(e.root.dataset.theme, 'light');
});
test('explicit choice survives system changes and updates accessible action label', () => {
  const e = environment({ dark: true });
  e.mount();
  e.toggle.click();
  assert.equal(e.storage.value, 'light');
  assert.equal(e.toggle.attributes['aria-label'], 'Activar tema oscuro');
  e.events.system();
  assert.equal(e.root.dataset.theme, 'light');
  e.toggle.click();
  assert.equal(e.storage.value, 'dark');
});
test('stored manual preference overrides system on page load', () => {
  const e = environment({ stored: 'dark' });
  assert.equal(e.root.dataset.theme, 'dark');
  e.mount();
  assert.equal(e.reset.disabled, false);
});
test('reset removes stored preference and resumes system tracking', () => {
  const e = environment({ stored: 'dark' });
  e.mount();
  e.reset.click();
  assert.equal(e.storage.value, null);
  assert.equal(e.root.dataset.theme, 'light');
  assert.equal(e.reset.disabled, true);
  e.media.matches = true;
  e.events.system();
  assert.equal(e.root.dataset.theme, 'dark');
});
test('blocked storage does not prevent manual toggle or system reset', () => {
  const e = environment({ blocked: true });
  e.mount();
  e.toggle.click();
  assert.equal(e.root.dataset.theme, 'dark');
  e.reset.click();
  assert.equal(e.root.dataset.theme, 'light');
});
test('storage events synchronize preference, removal and clear across tabs', () => {
  const e = environment();
  e.mount();
  e.events.storage({ key: 'other', newValue: 'dark' });
  assert.equal(e.root.dataset.theme, 'light');
  e.events.storage({ key: 'portfolio-theme', newValue: 'dark' });
  assert.equal(e.root.dataset.theme, 'dark');
  e.events.storage({ key: 'portfolio-theme', newValue: null });
  assert.equal(e.root.dataset.theme, 'light');
  e.events.storage({ key: 'portfolio-theme', newValue: 'dark' });
  e.events.storage({ key: null, newValue: null });
  assert.equal(e.root.dataset.theme, 'light');
});
test('invalid saved preferences fall back to the system', () => {
  const e = environment({ stored: 'invalid', dark: true });
  e.mount();
  assert.equal(e.root.dataset.theme, 'dark');
  assert.equal(e.reset.disabled, true);
});
