export interface CheckList {
  nom: string;
  items: CheckListItem[];
}

export interface CheckListItem {
  nom: string;
  valeur: string;
  //categorie: string;
}
