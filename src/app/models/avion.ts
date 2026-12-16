import { CheckList } from "./checkList";
import { lmeItem as LMEItem } from "./lmeItem";
export type Avions = Avion[];
export interface Avion{
  nom: string;
  lme: LMEItem[];
  vitesse: {
    vne: number;
    vs0: number;
  }
  checklists: CheckList[];
}
