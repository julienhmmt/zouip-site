export type Lang = 'fr' | 'en';
export type Page = 'home' | 'preview' | 'help' | 'privacy';

export const email = 'julien@hommet.net';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const asset = (path: string): string => base + path;

const paths: Record<Lang, Record<Page, string>> = {
  fr: { home: '', preview: 'apercu', help: 'aide', privacy: 'confidentialite' },
  en: { home: 'en/', preview: 'en/preview', help: 'en/help', privacy: 'en/privacy' },
};

export const href = (lang: Lang, page: Page): string => base + paths[lang][page];

export const ui = {
  fr: {
    nav: { home: 'Accueil', preview: 'Aperçu', help: 'Aide et contact', privacy: 'Confidentialité' },
    other: 'English',
    contact: 'Contact',
    skip: 'Aller au contenu',
    heroAlt: 'Un ours blanc souffle vers un pingouin sur la banquise.',
    tagline: 'Petits jeux pour iPhone, jouables hors ligne.',
    soon: "Pas encore disponible sur l'App Store.",
  },
  en: {
    nav: { home: 'Home', preview: 'Preview', help: 'Help and contact', privacy: 'Privacy' },
    other: 'Français',
    contact: 'Contact',
    skip: 'Skip to content',
    heroAlt: 'A polar bear blows towards a penguin on the ice floe.',
    tagline: 'Small iPhone games that work offline.',
    soon: 'Not yet available on the App Store.',
  },
} satisfies Record<Lang, unknown>;
