export type Product = {
  id: string
  name: string
  category: string
  price: number
  colors: string[]
  accent: string
}

export const products: Product[] = [
  {
    id: 'linen-overshirt',
    name: 'Linen Overshirt',
    category: 'Outerwear',
    price: 128,
    colors: ['Sand', 'Sage', 'Charcoal'],
    accent: 'linear-gradient(135deg, #d7c7a8, #a89272)',
  },
  {
    id: 'silk-slip-dress',
    name: 'Silk Slip Dress',
    category: 'Dresses',
    price: 164,
    colors: ['Champagne', 'Onyx'],
    accent: 'linear-gradient(135deg, #e7c9c1, #b57f79)',
  },
  {
    id: 'tailored-trouser',
    name: 'Tailored Trouser',
    category: 'Bottoms',
    price: 112,
    colors: ['Ink', 'Stone'],
    accent: 'linear-gradient(135deg, #9aa2ad, #5b6470)',
  },
  {
    id: 'cashmere-knit',
    name: 'Cashmere Knit',
    category: 'Knitwear',
    price: 198,
    colors: ['Oat', 'Rust', 'Slate'],
    accent: 'linear-gradient(135deg, #e0d3bf, #c39b6f)',
  },
  {
    id: 'pleated-midi-skirt',
    name: 'Pleated Midi Skirt',
    category: 'Bottoms',
    price: 96,
    colors: ['Bordeaux', 'Black'],
    accent: 'linear-gradient(135deg, #b98a8a, #7d4a4f)',
  },
  {
    id: 'structured-blazer',
    name: 'Structured Blazer',
    category: 'Outerwear',
    price: 224,
    colors: ['Camel', 'Navy'],
    accent: 'linear-gradient(135deg, #c9b79a, #8f7550)',
  },
]
