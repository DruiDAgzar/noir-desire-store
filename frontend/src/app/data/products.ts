export type Locale = "en" | "pl";

export type Product = {
  slug: string;
  name: string;
  collection: "Noir Desire" | "Midnight Muse" | "Velours de Nuit";
  price: string;
  description: {
    en: string;
    pl: string;
  };
  image: string;
  materials: {
    en: string[];
    pl: string[];
  };
  sizes: string[];
};

export const products: Product[] = [
  {
    slug: "midnight-obsession",
    name: "Midnight Obsession Bodysuit",
    collection: "Noir Desire",
    price: "€189",
    description: {
      en: "Sheer sculpted lines designed for moonlit confidence and unapologetic elegance.",
      pl: "Transparentne, rzeźbione linie stworzone dla nocnej pewności siebie i bezkompromisowej elegancji.",
    },
    image: "/images/products/midnight-obsession.jpg",
    materials: {
      en: ["Lace", "Mesh", "Soft elastic"],
      pl: ["Koronka", "Siateczka", "Miękka guma"],
    },
    sizes: ["XS", "S", "M", "L"],
  },
  {
    slug: "soft-whisper",
    name: "Soft Whisper Set",
    collection: "Midnight Muse",
    price: "€149",
    description: {
      en: "A romantic duo in satin and lace, balancing softness with irresistible allure.",
      pl: "Romantyczny komplet z satyny i koronki, łączący delikatność z nieodpartym urokiem.",
    },
    image: "/images/products/soft-whisper.jpg",
    materials: {
      en: ["Satin", "Soft lace", "Adjustable straps"],
      pl: ["Satyna", "Delikatna koronka", "Regulowane ramiączka"],
    },
    sizes: ["XS", "S", "M", "L"],
  },
  {
    slug: "velvet-eclipse",
    name: "Velvet Eclipse Corset",
    collection: "Velours de Nuit",
    price: "€229",
    description: {
      en: "Structured velvet silhouette crafted to frame the body like a work of art.",
      pl: "Strukturalna aksamitna sylwetka zaprojektowana tak, by oprawiać ciało jak dzieło sztuki.",
    },
    image: "/images/products/velvet-eclipse.jpg",
    materials: {
      en: ["Velvet", "Silk lining", "Gold-tone details"],
      pl: ["Aksamit", "Jedwabna podszewka", "Detale w kolorze złota"],
    },
    sizes: ["XS", "S", "M", "L"],
  },
];

// EN: Finds a product by its URL slug.
// PL: Znajduje produkt po jego adresie URL.
export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}