import { redirectIfWrongUrl } from '../url';

jest.mock('modules/utils/api.config', () => ({
  getGlobalConfig: () => ({ baseUrl: 'https://example.test' }),
}));
jest.mock('modules/header/utills', () => ({
  getHeaderConfig: () => ({ menu: { defaultLanguage: 'fr' } }),
}));

const env = process.env as Record<string, string | undefined>;
const originalNodeEnv = env.NODE_ENV;

beforeEach(() => {
  env.NODE_ENV = 'production';
});

afterAll(() => {
  env.NODE_ENV = originalNodeEnv;
});

describe('redirectIfWrongUrl', () => {
  const context = { locale: 'fr', resolvedUrl: '' };

  it('should not redirect when the path only differs by percent-encoding', () => {
    const redirect = redirectIfWrongUrl(
      '42',
      'Pain, fromage',
      { ...context, resolvedUrl: '/trek/42-Pain,-fromage' },
      '/trek',
    );

    expect(redirect).toBeNull();
  });

  it('should redirect when the slug does not match the title', () => {
    const redirect = redirectIfWrongUrl(
      '42',
      'Pain, fromage',
      { ...context, resolvedUrl: '/trek/42-Ancien-titre' },
      '/trek',
    );

    expect(redirect).toStrictEqual({
      destination: 'https://example.test/trek/42-Pain%2C-fromage',
      permanent: true,
    });
  });

  it('should redirect legacy colon URLs to the new slug', () => {
    const redirect = redirectIfWrongUrl(
      '42',
      'Thoré : Castans',
      { ...context, resolvedUrl: '/trek/42-Thore-%3A-Castans' },
      '/trek',
    );

    expect(redirect).toStrictEqual({
      destination: 'https://example.test/trek/42-Thore---Castans',
      permanent: true,
    });
  });
});
