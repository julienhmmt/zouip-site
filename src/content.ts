import type { Lang } from './i18n';

export interface Section {
  title: string;
  paragraphs: string[];
  /** sous la section : l'adresse de contact (page d'aide), ou un lien vers cette page */
  contact?: 'email' | 'link';
}

export interface Document {
  title: string;
  intro: string[];
  sections: Section[];
}

export const help: Record<Lang, Document> = {
  fr: {
    title: 'Aide et contact',
    intro: [],
    sections: [
      { title: 'Nous écrire', paragraphs: [], contact: 'email' },
      {
        title: 'Comment jouer',
        paragraphs: [
          'Maintenez pour charger, puis relâchez.',
          'Touchez quand le pingouin est dans le cercle : l’ours souffle.',
          'En vol, gardez le doigt posé pour planer. La jauge limite la durée.',
          'Pendant la glisse, touchez pour un petit saut qui évite les trous d’eau.',
          'Le vent change à chaque lancer\u00a0: le jeu indique s’il est de face ou dans le dos.',
          'Poisson rond corail : rebond. Poisson fin bleu : vitesse.',
          'Pastille claire : un bonus. Pastille foncée : à éviter.',
          'Sur la glace, le pingouin glisse mieux ; la poudreuse le freine.',
        ],
      },
      { title: 'Peut-on acheter sur le site ?', paragraphs: ['Non. Rien ne se vend ici : tout se passe dans le jeu.'] },
      { title: 'Faut-il Internet ?', paragraphs: ['Non.'] },
      { title: 'Pas de son ?', paragraphs: ['Vérifiez le bouton son du jeu, le mode silencieux et le volume de l’iPhone.'] },
      { title: 'Record ou objets disparus\u00a0?', paragraphs: ['Le record, les glaçons et les objets du vestiaire sont enregistrés sur l’iPhone. Supprimer l’application les efface, sauf restauration d’une sauvegarde.'] },
      { title: 'Un bug ?', paragraphs: ['Écrivez-nous avec le modèle d’iPhone, la version d’iOS et la version de Zouip (écran « À propos »).'] },
    ],
  },
  en: {
    title: 'Help and contact',
    intro: [],
    sections: [
      { title: 'Write to us', paragraphs: [], contact: 'email' },
      {
        title: 'How to play',
        paragraphs: [
          'Hold to charge, then release.',
          'Tap when the penguin is inside the circle: the bear blows.',
          'In the air, keep your finger down to glide. The gauge limits how long.',
          'While sliding, tap for a small hop over water holes.',
          'The wind changes with every throw: the game shows whether it is a headwind or a tailwind.',
          'Round coral fish: bounce. Slim blue fish: speed.',
          'Light badge: a bonus. Dark badge: avoid it.',
          'The penguin slides better on ice; powder snow slows it down.',
        ],
      },
      { title: 'Can I buy anything on this website?', paragraphs: ['No. Nothing is sold here: everything happens in the game.'] },
      { title: 'Do I need the Internet?', paragraphs: ['No.'] },
      { title: 'No sound?', paragraphs: ["Check the in-game sound button, silent mode and your iPhone's volume."] },
      { title: 'Record or items gone?', paragraphs: ['Your record, ice cubes and wardrobe items are stored on the iPhone. Deleting the app erases them, unless you restore a backup.'] },
      { title: 'Found a bug?', paragraphs: ['Write to us with your iPhone model, your iOS version and your Zouip version (the “About” screen).'] },
    ],
  },
};

export const privacy: Record<Lang, Document> = {
  fr: {
    title: 'Politique de confidentialité de Zouip',
    intro: ['Dernière mise à jour : 22 décembre 2026', 'Éditeur : Julien HOMMET.'],
    sections: [
      {
        title: 'L’application',
        paragraphs: [
          'Zouip ne collecte aucune donnée personnelle. L’application n’a pas de compte, pas de publicité, pas d’outil de mesure ni de suivi, et n’envoie rien d’elle-même sur Internet. Elle ne demande aucune autorisation et n’envoie aucune notification.',
          'Le record, les hauts faits, les glaçons, le vestiaire, le réglage du son et le fait d’avoir vu l’aide sont enregistrés sur votre iPhone uniquement. Ils peuvent faire partie de la sauvegarde de l’iPhone (iCloud ou ordinateur), gérée par Apple selon vos réglages. L’éditeur n’y a pas accès.',
          'Le bouton « Partager » crée sur votre iPhone une image du lancer et un court texte, sans aucune donnée personnelle. Ils ne partent que si vous choisissez un destinataire ou une application, qui les traite alors selon ses propres règles.',
          'L’éditeur ne reçoit rien et ne transmet aucune donnée à des tiers.',
        ],
      },
      {
        title: 'Conservation et suppression',
        paragraphs: [
          'Ces informations restent tant que l’application est installée. La supprimer les efface de l’iPhone.',
          'Si vous avez accepté le partage des données d’analyse avec les développeurs dans les réglages d’iOS, Apple peut transmettre à l’éditeur des rapports de plantage et des statistiques anonymes. Ce réglage se désactive dans Réglages, Confidentialité et sécurité, Analyse et améliorations.',
        ],
      },
      {
        title: 'Si vous nous écrivez',
        paragraphs: [
          'Votre adresse et votre message servent uniquement à vous répondre. Ils sont supprimés au plus tard un an après le dernier échange. Vous pouvez demander à les consulter, les corriger ou les supprimer à l’adresse de contact. Vous pouvez aussi saisir la CNIL (cnil.fr).',
        ],
        contact: 'link',
      },
      { title: 'Enfants', paragraphs: ['L’application est tout public et ne collecte aucune donnée, quel que soit l’âge.'] },
      { title: 'Ces pages web', paragraphs: ['Elles sont hébergées par GitHub (GitHub Pages), qui peut enregistrer des données techniques de connexion (dont l’adresse IP).'] },
      { title: 'Changements', paragraphs: ['Si l’application se met à traiter des données (compte, Game Center, achats), cette page sera mise à jour avant la diffusion de la version concernée.'] },
    ],
  },
  en: {
    title: 'Zouip privacy policy',
    intro: ['Last updated: 22 December 2026', 'Publisher: Julien HOMMET.'],
    sections: [
      {
        title: 'The app',
        paragraphs: [
          'Zouip does not collect any personal data. The app has no account, no advertising, no analytics or tracking tool, and sends nothing over the Internet by itself. It asks for no permission and sends no notification.',
          "Your record, your achievements, your ice cubes, your wardrobe, the sound setting and the fact that you have seen the help are stored on your iPhone only. They may be part of your iPhone's backup (iCloud or computer), handled by Apple according to your settings. The publisher has no access to it.",
          'The “Share” button creates a picture of your throw and a short text on your iPhone, with no personal data. They are only sent if you choose a recipient or an app, which then handles them under its own rules.',
          'The publisher receives nothing and passes no data to third parties.',
        ],
      },
      {
        title: 'Retention and deletion',
        paragraphs: [
          'This information is kept as long as the app is installed. Deleting the app erases it from the iPhone.',
          'If you have agreed in iOS settings to share analytics with app developers, Apple may send the publisher crash reports and anonymous statistics. You can turn this off in Settings, Privacy & Security, Analytics & Improvements.',
        ],
      },
      {
        title: 'If you write to us',
        paragraphs: [
          'Your address and your message are only used to reply to you. They are deleted no later than one year after the last exchange. You can ask to see, correct or delete them at the contact address. You can also refer the matter to the CNIL (cnil.fr), the French data protection authority.',
        ],
        contact: 'link',
      },
      { title: 'Children', paragraphs: ['The app is suitable for all ages and collects no data, whatever your age.'] },
      { title: 'These web pages', paragraphs: ['They are hosted by GitHub (GitHub Pages), which may record technical connection data (including the IP address).'] },
      { title: 'Changes', paragraphs: ['If the app starts processing data (account, Game Center, purchases), this page will be updated before the version concerned is released.'] },
    ],
  },
};

export interface Preview {
  title: string;
  intro: string;
  shots: { file: string; caption: string; alt: string }[];
}

export const preview: Record<Lang, Preview> = {
  fr: {
    title: 'Souffle Banquise en images',
    intro: 'L’ours souffle, le pingouin glisse le plus loin possible. Captures de l’application en cours de développement\u00a0: elle peut encore changer.',
    shots: [
      { file: 'fr/home', caption: 'Prêt à jouer', alt: 'Écran d’accueil : l’ours, le pingouin, le record, les glaçons et le bouton Jouer.' },
      { file: 'fr/start', caption: 'Soufflez au bon moment', alt: 'L’ours souffle sur le pingouin, entouré d’un cercle ; la jauge de puissance est en bas.' },
      { file: 'fr/glide', caption: 'Planez', alt: 'Le pingouin en vol au-dessus de la banquise, avec le vent affiché.' },
      { file: 'fr/slide', caption: 'Glissez et sautez les trous', alt: 'Le pingouin glisse sur le ventre, près de ressorts et d’un trou d’eau.' },
      { file: 'fr/end', caption: 'Gagnez des glaçons', alt: 'Fin de lancer à 796,9 mètres : nouveau record, glaçons gagnés et nouvel objet.' },
      { file: 'fr/scenery', caption: 'Choisissez votre décor', alt: 'Le vestiaire, onglet Décors : banquise, couchant, grotte et village de glace.' },
    ],
  },
  en: {
    title: 'Slip & Floe in pictures',
    intro: 'The bear blows, the penguin slides as far as it can. Screenshots of the app in development: it may still change.',
    shots: [
      { file: 'en/home', caption: 'Ready to play', alt: 'Home screen: the bear, the penguin, your best, ice cubes and the Play button.' },
      { file: 'en/start', caption: 'Puff at the right time', alt: 'The bear blows on the penguin, which is inside a circle; the power gauge is below.' },
      { file: 'en/glide', caption: 'Glide', alt: 'The penguin in the air above the ice floe, with the wind shown.' },
      { file: 'en/slide', caption: 'Slide and hop the holes', alt: 'The penguin belly-slides near snow mounds and a water hole.' },
      { file: 'en/end', caption: 'Earn ice cubes', alt: 'End of a 505.6-metre throw, with ice cubes earned and progress towards an item.' },
      { file: 'en/scenery', caption: 'Pick your scenery', alt: 'The wardrobe, Scenery tab: ice floe, sunset, cave and ice village.' },
    ],
  },
};
