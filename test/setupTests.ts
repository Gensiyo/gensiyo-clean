// test/setupTests.ts
import '@testing-library/jest-dom'
import { vi } from 'vitest' // if not using vitest, remove this line
// Basic no-op mock for next-i18next if needed:
jest.mock('next-i18next', () => ({
  useTranslation: () => ({ t: (k: string, d?: any) => d ?? k }),
}))

