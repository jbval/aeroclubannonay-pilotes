import { CheckList } from "./checkList";
import { lmeItem as LMEItem } from "./lmeItem";
import { Vitesse } from "./vitesse";
export type Avions = Avion[];
export interface Avion{
  nom: string;
  lme: {
    items:LMEItem[];
    pdfName:string;
  };
  vitesses: Vitesse[]
  checklists: CheckList[];
}


