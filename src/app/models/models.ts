import { CheckList } from './checkList';
import { lmeItem } from './lmeItem';
import { Vitesse } from './vitesse';

export type AvionModel= {
  lme: LMEModel[];
  checkLists: CheckListModel[];
  vitesses:VitesseModel[];
}

export interface LMEModel {
  ref: string;
  items: lmeItem[];
  pdfName?: string;
}

export interface CheckListModel{
  ref: string;
  checkLists: CheckList[]
  pdfName: string;
}

export interface VitesseModel{
  ref:string;
  vitesses: Vitesse[];
}
