/** Annonce telle que renvoyée par prixpierre-api. */
export interface Annonce {
  id: string;
  datePublication: string;
  ville: string;
  codePostal: string;
  typeBien: 'appartement' | 'maison';
  surface: number;
  nbPieces: number;
  etage: number | null;
  prix: number;
  description: string;
}

/** Prix au m², arrondi à l'euro. */
export function prixAuM2(annonce: Annonce): number {
  return Math.round(annonce.prix / annonce.surface);
}
