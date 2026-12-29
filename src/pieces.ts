export const pieces = [
  {
    slug: 'linie', name: 'Linie', type: 'Sideboard', wood: 'Elm', image: '/elm.svg',
    size: '165 × 46 × 75 cm', lead: '8 weeks',
    detail: 'Three sections follow the window spacing of a low brick house in Wondelgem. Two drawers hide table linen beside a pair of tall cupboards for plates.',
  },
  {
    slug: 'bank', name: 'Bank', type: 'Hall bench', wood: 'Ash', image: '/ash.svg',
    size: '145 × 42 × 44 cm', lead: '5 weeks',
    detail: 'A wide seat for a small hallway in Ledeberg. Gently eased edges and four tapered legs leave just enough room underneath for muddy boots.',
  },
  {
    slug: 'nacht', name: 'Nacht', type: 'Cabinet', wood: 'Walnut', image: '/walnut.svg',
    size: '135 × 48 × 70 cm', lead: '7 weeks',
    detail: 'A cabinet for a record collector in Bruges. Each tall bay takes a row of twelve-inch sleeves. Shallow drawers keep spare needles and brushes close at hand.',
  },
].map(piece => ({ ...piece, url: '/work/' + piece.slug + '/' }))
