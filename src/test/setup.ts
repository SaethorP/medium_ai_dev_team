import '@testing-library/jest-dom'

// jsdom doesn't implement matchMedia; useTheme reads it for the first-visit
// prefers-color-scheme default. Default to light (matches: false) in tests.
if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  })
}
