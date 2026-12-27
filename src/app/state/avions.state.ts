import { computed, effect, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import {
  signalStore,
  withState,
  withProps,
  withMethods,
  withHooks,
  patchState,
  withComputed,
} from '@ngrx/signals';
import { Store } from '@ngrx/store';
import { Avion, Avions as AvionsModel } from '../models/avion';
import { AvionModel } from '../models/models';
import { getRouterSelectors } from '@ngrx/router-store';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';

const { selectRouteParam } = getRouterSelectors();
const initialState = {
  //avions: [] as Avion[],
  // selectedAvion: null as Avion | null,
  selectedAvionId: null as string | null,
};
export const AvionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withProps(() => ({
    // Le httpResource est porté directement par le store
    _avionsResource: httpResource<AvionsModel>(() => 'avions.json', {
      defaultValue: [],
    }),
    _modelsResource: httpResource<AvionModel>(() => 'models.json'),
  })),
  withComputed((store) => ({
    avions: computed(() => store._avionsResource.value()),
    avionsIsLoading: computed(() => store._avionsResource.isLoading()),
    avionsError: computed(() => store._avionsResource.error()),
    avionsModels: computed(() => store._modelsResource.value()),
    avionsModelsIsLoading: computed(() => store._modelsResource.isLoading()),
    avionsModelsError: computed(() => store._modelsResource.error()),
    avionsFilled: computed(() => {
      const avions = store._avionsResource.value();
      const models = store._modelsResource.value();
      if (!models) {
        return avions;
      }
      const avionsFilled: Avion[] = [];
      for (let avion of avions) {
        let updatedAvion = {
          ...avion,
        };
        const matchingLME = models.lme.find(
          (l) => l.ref === avion.lme.modelRef,
        );
        if (matchingLME) {
          updatedAvion = {
            ...updatedAvion,
            lme: {
              ...updatedAvion.lme,
              items: matchingLME.items,
              pdfName: matchingLME.pdfName ?? avion.lme.pdfName,
            },
          };
        }

        const matchingChecklist = models.checkLists.find(
          (c) => c.ref === avion.checklists.modelRef,
        );
        if (matchingChecklist) {
          updatedAvion = {
            ...updatedAvion,
            checklists: {
              ...avion.checklists,
              items: matchingChecklist.checkLists,
              pdfName: matchingChecklist.pdfName,
            },
          };
        }
        const matchingSpeeds = models.vitesses.find(
          (v) => v.ref === avion.vitesses.modelRef,
        );
        if (matchingSpeeds) {
          updatedAvion = {
            ...updatedAvion,
            vitesses: {
              ...avion.vitesses,
              vitesses: matchingSpeeds.vitesses,
            },
          };
        }

        avionsFilled.push(updatedAvion);
      }
      return avionsFilled;
    }),
  })),
  withComputed((store) => ({
    selectedAvion: computed(() => {
      console.log('cl', store.avionsFilled());
      if (!store.avionsFilled()?.length || !store.selectedAvionId) {
        return null;
      }
      return store
        .avionsFilled()
        .find((a) => a.nom === store.selectedAvionId());
    }),
  })),
  withMethods((store) => ({
    // selectAvion(avion: Avion) {
    //   patchState(store, { selectedAvion: avion });
    // },
    selectAvionId: rxMethod<string | undefined>(
      pipe(
        tap(console.log),
        switchMap((avionId) => {
          if (!avionId) {
            return [];
          }
          // console.log(store.avions());
          // const selectedAvion = store.avions().find((a) => a.nom === avionId);
          // console.log(selectedAvion);
          patchState(store, {
            selectedAvionId: avionId,
          });
          return [];
        }),
      ),
    ),
    reload() {
      store._avionsResource.reload();
    },
  })),
  // withHooks({
  //   onInit(store) {
  //     // Si tu as besoin d'un effect pour réagir au chargement (logs, sélection par défaut, etc.)
  //     effect(() => {
  //       const list = store._avionsResource.value();

  //       patchState(store, { avions: list });
  //     });
  //   },
  // }),
  withHooks((store, ngrxStore = inject(Store)) => ({
    onInit() {
      store.selectAvionId(ngrxStore.select(selectRouteParam('avionId')));
    },
  })),
);
