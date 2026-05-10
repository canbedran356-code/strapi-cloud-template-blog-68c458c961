const config = {
  auth: {
    logo: null,
  },
  head: {
    favicon: '/favicon.png',
  },
  locales: ['tr'],
  menu: {
    logo: null,
  },
  theme: {
    light: {
      colors: {
        primary100: '#f6e5e8',
        primary200: '#e9b8bf',
        primary500: '#a52132',
        primary600: '#8f1b2a',
        primary700: '#741521',
        neutral0: '#ffffff',
        neutral100: '#f5f5f3',
        neutral900: '#161616',
      },
    },
  },
  translations: {
    tr: {
      'Auth.form.welcome.title': 'Berxwedan Nûçe',
      'Auth.form.welcome.subtitle': 'Haber merkezi yönetim paneli',
      'app.components.LeftMenu.navbrand.title': 'Berxwedan Nûçe',
      'app.components.LeftMenu.navbrand.workplace': 'Newsroom CMS',
    },
  },
  tutorials: false,
  notifications: {
    releases: false,
  },
};

const bootstrap = () => {};

export default {
  config,
  bootstrap,
};
