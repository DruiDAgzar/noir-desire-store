export type Product = {
  id: number;
  name: string;
  slug: string;
  collection: string;
  price: string;
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Midnight Obsession",
    slug: "midnight-obsession",
    collection: "Noir Desire",
    price: "€120",
    description: "Provocative / Confident / Night",
    image: "/images/products/midnight-obsession.jpg",
  },
  {
    id: 2,
    name: "Soft Whisper",
    slug: "soft-whisper",
    collection: "Midnight Muse",
    price: "€95",
    description: "Romantic / Soft / Intimate",
    image: "/images/products/soft-whisper.jpg",
  },
  {
    id: 3,
    name: "Velvet Eclipse",
    slug: "velvet-eclipse",
    collection: "Velours de Nuit",
    price: "€150",
    description: "Luxury / Deep / Elegant",
    image: "/images/products/velvet-eclipse.jpg",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}