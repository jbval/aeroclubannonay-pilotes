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
import { Avions as AvionsModel } from '../models/avion';
import { AvionModel } from '../models/models';
import { getRouterSelectors } from '@ngrx/router-store';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap } from 'rxjs';

const { selectRouteParam } = getRouterSelectors();
const initialState = {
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
      if (!avions?.length || !models) {
        return [];
      }
      return avions.map((avion) => {
        const matchingLME = models.lme.find(
          (l) => l.ref === avion.lme.modelRef,
        );
        const matchingChecklist = models.checkLists.find(
          (c) => c.ref === avion.checklists.modelRef,
        );
        const matchingSpeeds = models.vitesses.find(
          (v) => v.ref === avion.vitesses.modelRef,
        );

        return {
          ...avion,
          lme: matchingLME
            ? {
                ...avion.lme,
                items: matchingLME.items,
                pdfName: matchingLME.pdfName ?? avion.lme.pdfName,
              }
            : avion.lme,
          checklists: matchingChecklist
            ? {
                ...avion.checklists,
                items: matchingChecklist.checkLists,
                pdfName: matchingChecklist.pdfName,
              }
            : avion.checklists,
          vitesses: matchingSpeeds
            ? {
                ...avion.vitesses,
                vitesses: matchingSpeeds.vitesses,
              }
            : avion.vitesses,
        };
      });
    }),
  })),
  withComputed((store) => ({
    selectedAvion: computed(() => {
      if (!store.avionsFilled()?.length || !store.selectedAvionId()) {
        return null;
      }
      return store
        .avionsFilled()
        .find((a) => a.nom === store.selectedAvionId());
    }),
  })),
  withMethods((store) => ({
    selectAvionId: rxMethod<string | undefined>(
      pipe(
        switchMap((avionId) => {
          if (!avionId) {
            return [];
          }
          patchState(store, {
            selectedAvionId: avionId,
          });
          return [];
        }),
      ),
    ),
    reload() {
      store._avionsResource.reload();
      store._modelsResource.reload();
    },
  })),
  withHooks((store, ngrxStore = inject(Store)) => ({
    onInit() {
      store.selectAvionId(ngrxStore.select(selectRouteParam('avionId')));
      effect(() => {
        const error = store._modelsResource.error();
        if (error) {
          setTimeout(() => store._modelsResource.reload(), 300);
        }
        const errorAvion = store._avionsResource.error();
        if (errorAvion) {
          setTimeout(() => store._avionsResource.reload(), 300);
        }
      });
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          store._avionsResource.reload();
          store._modelsResource.reload();
        });
      }
    },
  })),
);
