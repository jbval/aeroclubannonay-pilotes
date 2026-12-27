import { CheckList } from './checkList';
import { lmeItem as LMEItem } from './lmeItem';
import { Vitesse } from './vitesse';
export type Avions = Avion[];
export interface Avion {
  nom: string;
  lme: {
    modelRef: string;
    items?: LMEItem[];
    pdfName?: string;
  };
  vitesses: {
    modelRef: string;
    vitesses?: Vitesse[];
  };
  checklists: {
    modelRef: string;
    pdfName?: string;
    items?: CheckList[];
  };
}
