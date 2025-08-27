// src/data/curatedData.ts

export interface CuratedItem {
  title: string;
  description: string;
  image: string;
  category?: string;
}

export const curatedData: CuratedItem[] = [
  {
    title: "Modern Classic",
    description: "Timeless pieces with a contemporary twist. Our Modern Classic collection combines traditional tailoring with modern silhouettes.",
    image: "/images/modernclassic.jpg",
  },
  {
    title: "Street Chic",
    description: "Urban elegance meets casual sophistication. The Street Chic collection redefines everyday wear with elevated basics, statement accessories.",
    image: "/images/streetchic.jpg",
  },
  {
    title: "Sophisticated Edge",
    description: "Bold designs for the fashion-forward individual. Our Sophisticated Edge collection features dramatic cuts, luxurious textures.",
    image: "/images/sophisticatededge.jpg",
  }
];