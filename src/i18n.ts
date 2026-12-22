export type Lang = 'fr' | 'en';
export type Page = 'home' | 'preview' | 'wardrobe' | 'help' | 'privacy';

export const email = 'julien@hommet.net';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const asset = (path: string): string => base + path;

const paths: Record<Lang, Record<Page, string>> = {
  fr: { home: '', preview: 'apercu', wardrobe: 'vestiaire', help: 'aide', privacy: 'confidentialite' },
  en: { home: 'en/', preview: 'en/preview', wardrobe: 'en/wardrobe', help: 'en/help', privacy: 'en/privacy' },
};

export const href = (lang: Lang, page: Page): string => base + paths[lang][page];

interface Copy {
  locale: string;
  nav: Record<Page, string>;
  /** nom de l'autre langue, dans cette autre langue */
  other: string;
  skip: string;
  menu: string;
  titles: Record<Page, string>;
  descriptions: Record<Page, string>;
  soon: string;
  home: {
    headline: string;
    lead: string;
    cta: string;
    heroAlt: string;
    points: { title: string; text: string }[];
  };
}

export const ui: Record<Lang, Copy> = {
  fr: {
    locale: 'fr_FR',
    nav: { home: 'Accueil', preview: 'Aperçu', wardrobe: 'Vestiaire', help: 'Aide', privacy: 'Confidentialité' },
    other: 'English',
    skip: 'Aller au contenu',
    menu: 'Menu principal',
    titles: {
      home: 'Zouip, petits jeux pour iPhone',
      preview: 'Aperçu du jeu · Zouip',
      wardrobe: 'Le vestiaire · Zouip',
      help: 'Aide et contact · Zouip',
      privacy: 'Confidentialité · Zouip',
    },
    descriptions: {
      home: 'Soufflez le pingouin le plus loin possible sur la banquise. Un jeu pour iPhone, hors ligne, sans publicité et sans compte.',
      preview: 'Quelques images de Souffle Banquise, le premier mini-jeu de Zouip.',
      wardrobe: 'Les tenues de l’ours et du pingouin, en préparation : leurs noms et la façon de les obtenir dans le jeu.',
      help: 'Comment jouer à Zouip, les questions fréquentes et comment nous écrire.',
      privacy: 'Zouip ne collecte aucune donnée personnelle : la politique de confidentialité complète.',
    },
    soon: 'Bientôt sur iPhone. Pas encore disponible sur l’App Store.',
    home: {
      headline: 'Un souffle, et le pingouin file\u202f!',
      lead: 'Dosez l’élan, soufflez au bon moment et glissez le plus loin possible sur la banquise. Souffle Banquise est le premier mini-jeu de Zouip.',
      cta: 'Voir le jeu',
      heroAlt: 'Un ours blanc à écharpe rouge souffle vers un pingouin sur la banquise.',
      points: [
        { title: 'Hors ligne', text: 'Jouez partout, même sans réseau.' },
        { title: 'Sans publicité', text: 'Rien ne vient couper la partie.' },
        { title: 'Sans compte', text: 'Aucune inscription, aucune donnée collectée.' },
      ],
    },
  },
  en: {
    locale: 'en_GB',
    nav: { home: 'Home', preview: 'Preview', wardrobe: 'Wardrobe', help: 'Help', privacy: 'Privacy' },
    other: 'Français',
    skip: 'Skip to content',
    menu: 'Main menu',
    titles: {
      home: 'Zouip, small games for iPhone',
      preview: 'Game preview · Zouip',
      wardrobe: 'The wardrobe · Zouip',
      help: 'Help and contact · Zouip',
      privacy: 'Privacy · Zouip',
    },
    descriptions: {
      home: 'Blow the penguin as far as you can across the ice. An iPhone game that works offline, with no ads and no account.',
      preview: 'A few pictures of Slip & Floe, the first Zouip mini-game.',
      wardrobe: 'Outfits for the bear and the penguin, still in the works: their names and how to get them in the game.',
      help: 'How to play Zouip, frequently asked questions and how to write to us.',
      privacy: 'Zouip collects no personal data: read the full privacy policy.',
    },
    soon: 'Coming to iPhone. Not yet available on the App Store.',
    home: {
      headline: 'One breath, and off goes the penguin!',
      lead: 'Build up your power, blow at just the right time and slide as far as you can across the ice. Slip & Floe is the first Zouip mini-game.',
      cta: 'See the game',
      heroAlt: 'A polar bear in a red scarf blows towards a penguin on the ice.',
      points: [
        { title: 'Offline', text: 'Play anywhere, even with no signal.' },
        { title: 'No ads', text: 'Nothing interrupts your game.' },
        { title: 'No account', text: 'No sign-up, no data collected.' },
      ],
    },
  },
};

export const notFound = {
  title: 'Page introuvable · Page not found',
  fr: 'Cette page a glissé trop loin.',
  en: 'This page slid too far.',
};
