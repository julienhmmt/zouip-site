import type { Lang } from './i18n';

export type Way = 'free' | 'earn' | 'ice' | 'shop';

export interface Piece {
  file: string;
  name: Record<Lang, string>;
  item: Record<Lang, string>;
  way: Way;
  goal?: Record<Lang, string>;
}

export interface Shelf {
  id: string;
  title: Record<Lang, string>;
  /** hauteur de l'image, pour une largeur de 297 */
  height: number;
  pieces: Piece[];
}

export const shelves: Shelf[] = [
  {
    id: 'pairs',
    title: { fr: 'Les paires', en: 'Pairs' },
    height: 198,
    pieces: [
      { file: 'pair-sailor', name: { fr: 'Vieux loups de glace', en: 'Old Sea Dogs' }, item: { fr: 'Paire marin', en: 'Sailor pair' }, way: 'earn', goal: { fr: 'Atteindre 1 000 m', en: 'Reach 1,000 m' } },
      { file: 'pair-mountain', name: { fr: 'Sommet du froid', en: 'Peak Chill' }, item: { fr: 'Paire montagne', en: 'Mountain pair' }, way: 'earn', goal: { fr: 'Éviter 5 trous en un lancer', en: 'Dodge 5 holes in one throw' } },
      { file: 'pair-aviator', name: { fr: 'Pas fait pour voler', en: 'Flightless Aces' }, item: { fr: 'Paire aviateur', en: 'Aviator pair' }, way: 'ice' },
      { file: 'pair-fisher', name: { fr: 'Bredouilles', en: 'Nothing Biting' }, item: { fr: 'Paire pêcheur', en: 'Fishing pair' }, way: 'ice' },
      { file: 'pair-party', name: { fr: 'Fêtards givrés', en: 'Party Animals' }, item: { fr: 'Paire fête', en: 'Party pair' }, way: 'ice' },
      { file: 'pair-scottish', name: { fr: 'Frisquet en kilt', en: 'Chilly Knees' }, item: { fr: 'Paire écossaise', en: 'Scottish pair' }, way: 'shop' },
      { file: 'pair-samurai', name: { fr: 'Sabre au vestiaire', en: 'All Armour, No Hurry' }, item: { fr: 'Paire samouraï', en: 'Samurai pair' }, way: 'shop' },
      { file: 'pair-chinese', name: { fr: 'Sur leur 31 sous zéro', en: 'Dressed to Chill' }, item: { fr: 'Paire chinoise', en: 'Chinese pair' }, way: 'shop' },
    ],
  },
  {
    id: 'bear',
    title: { fr: 'L’ours', en: 'The bear' },
    height: 198,
    pieces: [
      { file: 'bear-bobble', name: { fr: 'Pompon chef', en: 'Boss Bobble' }, item: { fr: 'Bonnet à pompon', en: 'Bobble hat' }, way: 'earn', goal: { fr: 'Atteindre 500 m', en: 'Reach 500 m' } },
      { file: 'bear-stripes', name: { fr: 'Cache-gros-cou', en: 'Big Neck Wrap' }, item: { fr: 'Écharpe rayée', en: 'Striped scarf' }, way: 'earn', goal: { fr: '10 souffles parfaits', en: '10 perfect puffs' } },
      { file: 'bear-glasses', name: { fr: 'Ours savant', en: 'Professor Paws' }, item: { fr: 'Lunettes rondes', en: 'Round glasses' }, way: 'earn', goal: { fr: '3 poissons en un lancer', en: '3 fish in one throw' } },
      { file: 'bear-polar', name: { fr: 'Surpoil', en: 'Extra Fluff' }, item: { fr: 'Combinaison polaire', en: 'Polar suit' }, way: 'ice' },
      { file: 'bear-hockey', name: { fr: 'Tête dure', en: 'Thick Skull' }, item: { fr: 'Casque de hockey', en: 'Hockey helmet' }, way: 'ice' },
      { file: 'bear-shades', name: { fr: 'Trop frais', en: 'Too Cool' }, item: { fr: 'Lunettes de soleil', en: 'Sunglasses' }, way: 'ice' },
      { file: 'bear-sailor-hat', name: { fr: 'Pompon à bord', en: 'Deck Bobble' }, item: { fr: 'Bonnet marin', en: 'Sailor hat' }, way: 'earn', goal: { fr: 'Avec la paire marin', en: 'With the sailor pair' } },
      { file: 'bear-sailor-scarf', name: { fr: 'Mal de mer', en: 'Seasick Scarf' }, item: { fr: 'Écharpe marine', en: 'Navy scarf' }, way: 'earn', goal: { fr: 'Avec la paire marin', en: 'With the sailor pair' } },
      { file: 'bear-mountain-hat', name: { fr: 'Grosse boule', en: 'Snowball Top' }, item: { fr: 'Bonnet de montagne', en: 'Mountain hat' }, way: 'earn', goal: { fr: 'Avec la paire montagne', en: 'With the mountain pair' } },
      { file: 'bear-mountain-scarf', name: { fr: 'Première corde', en: 'First on the Rope' }, item: { fr: 'Écharpe de montagne', en: 'Mountain scarf' }, way: 'earn', goal: { fr: 'Avec la paire montagne', en: 'With the mountain pair' } },
      { file: 'bear-aviator-helmet', name: { fr: 'Commandant Gros', en: 'Captain Chonk' }, item: { fr: 'Casque d’aviateur', en: 'Flying helmet' }, way: 'ice' },
      { file: 'bear-mustard-scarf', name: { fr: 'Au vent', en: 'Windswept' }, item: { fr: 'Écharpe moutarde', en: 'Mustard scarf' }, way: 'ice' },
      { file: 'bear-souwester', name: { fr: 'Pluie ? Où ça ?', en: 'What Rain?' }, item: { fr: 'Suroît', en: 'Sou’wester' }, way: 'ice' },
      { file: 'bear-green-scarf', name: { fr: 'Algue chic', en: 'Seaweed Chic' }, item: { fr: 'Écharpe verte', en: 'Green scarf' }, way: 'ice' },
      { file: 'bear-party-hat', name: { fr: 'Corne de fête', en: 'Party Horn' }, item: { fr: 'Chapeau pointu', en: 'Party hat' }, way: 'ice' },
      { file: 'bear-bow-tie', name: { fr: 'Gentleours', en: 'Gentlebear' }, item: { fr: 'Nœud papillon', en: 'Bow tie' }, way: 'ice' },
      { file: 'bear-beret', name: { fr: 'Grosse galette', en: 'Flat Out' }, item: { fr: 'Béret écossais', en: 'Tartan beret' }, way: 'shop' },
      { file: 'bear-tartan-scarf', name: { fr: 'Carreaux XXL', en: 'Extra Large Checks' }, item: { fr: 'Écharpe tartan', en: 'Tartan scarf' }, way: 'shop' },
      { file: 'bear-kabuto', name: { fr: 'Casque à cornes d’ours', en: 'Bear Horns' }, item: { fr: 'Casque kabuto', en: 'Kabuto helmet' }, way: 'shop' },
      { file: 'bear-armour', name: { fr: 'Ours blindé', en: 'Armoured Bear' }, item: { fr: 'Armure', en: 'Armour' }, way: 'shop' },
      { file: 'bear-cap', name: { fr: 'Cerise sur l’ours', en: 'Cherry on Top' }, item: { fr: 'Calotte', en: 'Skullcap' }, way: 'shop' },
      { file: 'bear-jacket', name: { fr: 'Boutonné de travers', en: 'Buttoned Up Wrong' }, item: { fr: 'Veste tang', en: 'Tang jacket' }, way: 'shop' },
    ],
  },
  {
    id: 'penguin',
    title: { fr: 'Le pingouin', en: 'The penguin' },
    height: 198,
    pieces: [
      { file: 'penguin-nightcap', name: { fr: 'Réveillez-moi pas', en: 'Do Not Wake' }, item: { fr: 'Bonnet de nuit', en: 'Nightcap' }, way: 'earn', goal: { fr: 'Glisser 150 m', en: 'Slide 150 m' } },
      { file: 'penguin-knit', name: { fr: 'Tricot de mamie', en: 'Granny’s Knit' }, item: { fr: 'Écharpe tricot', en: 'Knitted scarf' }, way: 'earn', goal: { fr: 'Attraper 25 poissons', en: 'Catch 25 fish' } },
      { file: 'penguin-glasses', name: { fr: 'M’ouais savant', en: 'Well, Actually' }, item: { fr: 'Lunettes rondes', en: 'Round glasses' }, way: 'earn', goal: { fr: 'Atteindre 2 000 m', en: 'Reach 2,000 m' } },
      { file: 'penguin-astronaut', name: { fr: 'Enfin je vole', en: 'Finally Flying' }, item: { fr: 'Combinaison d’astronaute', en: 'Spacesuit' }, way: 'shop' },
      { file: 'penguin-explorer', name: { fr: 'Perdu expert', en: 'Expertly Lost' }, item: { fr: 'Casque d’explorateur', en: 'Explorer helmet' }, way: 'ice' },
      { file: 'penguin-ski', name: { fr: 'Tout schuss, bof', en: 'Downhill, Whatever' }, item: { fr: 'Masque de ski', en: 'Ski goggles' }, way: 'ice' },
      { file: 'penguin-sailor-hat', name: { fr: 'Moussaillon blasé', en: 'Bored Sailor' }, item: { fr: 'Bonnet marin', en: 'Sailor hat' }, way: 'earn', goal: { fr: 'Avec la paire marin', en: 'With the sailor pair' } },
      { file: 'penguin-sailor-collar', name: { fr: 'Col qui tangue', en: 'Wobbly Collar' }, item: { fr: 'Col marin', en: 'Sailor collar' }, way: 'earn', goal: { fr: 'Avec la paire marin', en: 'With the sailor pair' } },
      { file: 'penguin-mountain-hat', name: { fr: 'Petit sommet', en: 'Tiny Summit' }, item: { fr: 'Bonnet de montagne', en: 'Mountain hat' }, way: 'earn', goal: { fr: 'Avec la paire montagne', en: 'With the mountain pair' } },
      { file: 'penguin-mountain-scarf', name: { fr: 'Raclette après', en: 'Fondue Later' }, item: { fr: 'Écharpe de montagne', en: 'Mountain scarf' }, way: 'earn', goal: { fr: 'Avec la paire montagne', en: 'With the mountain pair' } },
      { file: 'penguin-aviator-helmet', name: { fr: 'Permis de planer', en: 'Licence to Glide' }, item: { fr: 'Casque d’aviateur', en: 'Flying helmet' }, way: 'ice' },
      { file: 'penguin-mustard-scarf', name: { fr: 'Moutarde au nez', en: 'Cut the Mustard' }, item: { fr: 'Écharpe moutarde', en: 'Mustard scarf' }, way: 'ice' },
      { file: 'penguin-souwester', name: { fr: 'Parapluie de tête', en: 'Head Brolly' }, item: { fr: 'Suroît', en: 'Sou’wester' }, way: 'ice' },
      { file: 'penguin-raincoat', name: { fr: 'Poussin fâché', en: 'Grumpy Duckling' }, item: { fr: 'Ciré jaune', en: 'Yellow raincoat' }, way: 'ice' },
      { file: 'penguin-party-hat', name: { fr: 'Youpi.', en: 'Yay.' }, item: { fr: 'Chapeau pointu', en: 'Party hat' }, way: 'ice' },
      { file: 'penguin-bow-tie', name: { fr: 'Déjà en smoking', en: 'Already in a Tux' }, item: { fr: 'Nœud papillon', en: 'Bow tie' }, way: 'ice' },
      { file: 'penguin-beret', name: { fr: 'Tête au chaud', en: 'Warm Noggin' }, item: { fr: 'Béret écossais', en: 'Tartan beret' }, way: 'shop' },
      { file: 'penguin-kilt', name: { fr: 'Courant d’air', en: 'Breezy Bottom' }, item: { fr: 'Kilt', en: 'Kilt' }, way: 'shop' },
      { file: 'penguin-headband', name: { fr: 'Concentré, enfin', en: 'Focused, Finally' }, item: { fr: 'Bandeau', en: 'Headband' }, way: 'shop' },
      { file: 'penguin-armour', name: { fr: 'Boîte de sardine', en: 'Sardine Tin' }, item: { fr: 'Armure', en: 'Armour' }, way: 'shop' },
      { file: 'penguin-cap', name: { fr: 'Petit bouton', en: 'Little Button' }, item: { fr: 'Calotte', en: 'Skullcap' }, way: 'shop' },
      { file: 'penguin-jacket', name: { fr: 'Presque souriant', en: 'Almost Smiling' }, item: { fr: 'Veste tang', en: 'Tang jacket' }, way: 'shop' },
    ],
  },
  {
    id: 'scenery',
    title: { fr: 'Les décors', en: 'Scenery' },
    height: 198,
    pieces: [
      { file: 'scenery-floe', name: { fr: 'Banquise', en: 'Ice floe' }, item: { fr: 'Décor de départ', en: 'Starting scenery' }, way: 'free' },
      { file: 'scenery-sunset', name: { fr: 'Banquise au couchant', en: 'Sunset ice floe' }, item: { fr: 'Décor du soir', en: 'Evening scenery' }, way: 'earn', goal: { fr: 'Atteindre 500 m', en: 'Reach 500 m' } },
      { file: 'scenery-cave', name: { fr: 'Grotte de glace', en: 'Ice cave' }, item: { fr: 'Décor sous la glace', en: 'Under-the-ice scenery' }, way: 'earn', goal: { fr: 'Atteindre 1 500 m', en: 'Reach 1,500 m' } },
      { file: 'scenery-village', name: { fr: 'Village de glace', en: 'Ice village' }, item: { fr: 'Décor avec igloos', en: 'Igloo scenery' }, way: 'ice' },
      { file: 'scenery-forest', name: { fr: 'Forêt enneigée', en: 'Snowy forest' }, item: { fr: 'Décor avec sapins', en: 'Fir tree scenery' }, way: 'ice' },
    ],
  },
  {
    id: 'trails',
    title: { fr: 'Les traînées', en: 'Trails' },
    height: 149,
    pieces: [
      { file: 'trail-aurora', name: { fr: 'Aurore du soir', en: 'Northern Delight' }, item: { fr: 'Traînée aurore', en: 'Aurora trail' }, way: 'shop' },
      { file: 'trail-stars', name: { fr: 'Sous les étoiles', en: 'Starstruck Slide' }, item: { fr: 'Traînée étoiles', en: 'Star trail' }, way: 'shop' },
      { file: 'trail-confetti', name: { fr: 'Fête en sillage', en: 'Confetti Wake' }, item: { fr: 'Traînée confettis', en: 'Confetti trail' }, way: 'shop' },
      { file: 'trail-ember', name: { fr: 'Chaud devant', en: 'Hot Stuff' }, item: { fr: 'Traînée braise', en: 'Ember trail' }, way: 'shop' },
    ],
  },
];

interface Copy {
  title: string;
  intro: string[];
  ways: Record<Way, { tag: string; text: string }>;
  jump: string;
}

export const wardrobe: Record<Lang, Copy> = {
  fr: {
    title: 'Le vestiaire',
    intro: [
      'Il est en préparation\u00a0: ce sont des maquettes, qui peuvent encore changer. Dans le jeu, on pourra essayer chaque pièce avant de l’avoir.',
      'On ne peut rien acheter sur ce site\u00a0: tout se passe dans le jeu.',
      'Quand la boutique ouvrira dans le jeu, les achats passeront par l’App Store et seront réservés aux adultes, ou aux mineurs avec l’accord d’un parent.',
    ],
    ways: {
      free: { tag: 'Offert', text: 'dès le début' },
      earn: { tag: 'À gagner', text: 'en réussissant un objectif dans le jeu' },
      ice: { tag: 'Glaçons', text: 'la monnaie du jeu' },
      shop: { tag: 'Boutique du jeu', text: 'à l’ouverture de la boutique' },
    },
    jump: 'Aller à un rayon',
  },
  en: {
    title: 'The wardrobe',
    intro: [
      'It is still in the works: these are mock-ups and may change. In the game, you will be able to try every piece on before you get it.',
      'Nothing can be bought on this website: everything happens in the game.',
      'When the shop opens in the game, purchases will go through the App Store and will be for adults only, or for minors with a parent’s consent.',
    ],
    ways: {
      free: { tag: 'Free', text: 'from the start' },
      earn: { tag: 'To earn', text: 'by reaching a goal in the game' },
      ice: { tag: 'Ice cubes', text: 'the in-game currency' },
      shop: { tag: 'In-game shop', text: 'once the shop opens' },
    },
    jump: 'Jump to a section',
  },
};
