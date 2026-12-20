// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { toggleTheme } from './theme';

function mockSystemDark(isDark: boolean): void {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockReturnValue({ matches: isDark } as MediaQueryList),
  );
}

describe('toggleTheme', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#000">';
    delete document.documentElement.dataset['theme'];
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  test('switches to dark when the system is light and nothing is saved', () => {
    mockSystemDark(false);

    toggleTheme();

    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  test('switches to light when the system is dark and nothing is saved', () => {
    mockSystemDark(true);

    toggleTheme();

    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  test('flips an explicit choice regardless of the system preference', () => {
    mockSystemDark(true);
    document.documentElement.dataset['theme'] = 'light';

    toggleTheme();

    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  test('updates the theme-color meta tag from the --bg token', () => {
    mockSystemDark(false);
    document.documentElement.style.setProperty('--bg', '#0e0f11');

    toggleTheme();

    expect(
      document
        .querySelector('meta[name="theme-color"]')
        ?.getAttribute('content'),
    ).toBe('#0e0f11');
  });

  test('still applies the theme when storage is blocked', () => {
    mockSystemDark(false);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    expect(() => toggleTheme()).not.toThrow();
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });
});
