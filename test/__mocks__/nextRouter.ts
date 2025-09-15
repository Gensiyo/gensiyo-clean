// test/__mocks__/nextRouter.ts
export const mockRouter = {
  pathname: '/',
  route: '/',
  query: {},
  asPath: '/',
  basePath: '',
  push: jest.fn(),
  replace: jest.fn(),
  reload: jest.fn(),
  prefetch: jest.fn(),
  back: jest.fn(),
  events: { on: jest.fn(), off: jest.fn(), emit: jest.fn() },
  isFallback: false,
  locale: 'en',
  locales: ['en', 'zh', 'de'],
  defaultLocale: 'en',
}
jest.mock('next/router', () => ({
  useRouter() { return mockRouter },
}))

