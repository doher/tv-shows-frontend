export type Show = {
  id: number;
  isFavorite: boolean;
  name: string;
  url: string;
  genres: string[];
  premiered: string | null;
  image: { medium: string } | null;
  rating: { average: number | null };
};
