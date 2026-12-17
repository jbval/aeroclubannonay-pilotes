import { CheckList } from "./checkList";
import { lmeItem as LMEItem } from "./lmeItem";
import { Vitesse } from "./vitesse";
export type Avions = Avion[];
export interface Avion{
  nom: string;
  lme: LMEItem[];
  vitesses: Vitesse[]
  checklists: CheckList[];
}


