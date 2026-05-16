import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock simple pour matchMedia si nécessaire (souvent requis par certaines libs UI)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // déprécié
    removeListener: vi.fn(), // déprécié
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
