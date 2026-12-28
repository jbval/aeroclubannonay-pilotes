import { computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  signalStore,
  withState,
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
import { catchError, EMPTY, forkJoin, pipe, retry, switchMap, tap } from 'rxjs';

const { selectRouteParam } = getRouterSelectors();
interface AvionsState {
  avions: AvionsModel;
  models: AvionModel | null;
  isLoading: boolean;
  error: unknown | null;
  selectedAvionId: string | null;
}

const initialState: AvionsState = {
  selectedAvionId: null as string | null,
  avions: [],
  models: null,
  isLoading: false,
  error: null,
};
export const AvionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    avions: computed(() => store.avions()),
    avionsIsLoading: computed(() => store.isLoading()),
    avionsError: computed(() => store.error()),
    avionsModels: computed(() => store.models()),
    avionsModelsIsLoading: computed(() => store.isLoading()),
    avionsModelsError: computed(() => store.error()),
    avionsFilled: computed(() => {
      const avions = store.avions();
      const models = store.models();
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
  withMethods((store, http = inject(HttpClient)) => {
    const loadData = rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() => {
          const avionsUrl = new URL('avions.json', document.baseURI).href;
          const modelsUrl = new URL('models.json', document.baseURI).href;

          return forkJoin({
            avions: http.get<AvionsModel>(avionsUrl),
            models: http.get<AvionModel>(modelsUrl),
          }).pipe(
            retry({ count: 3, delay: 300 }),
            tap(({ avions, models }) => {
              patchState(store, {
                avions,
                models,
                isLoading: false,
                error: null,
              });
            }),
            catchError((err) => {
              patchState(store, { isLoading: false, error: err });
              return EMPTY;
            }),
          );
        }),
      ),
    );

    return {
      loadData,
      reload() {
        loadData();
      },
      selectAvionId: rxMethod<string | undefined>(
        pipe(
          tap((avionId) => {
            if (avionId) {
              patchState(store, { selectedAvionId: avionId });
            }
          }),
        ),
      ),
    };
  }),
  withHooks((store, ngrxStore = inject(Store)) => ({
    onInit() {
      store.loadData();
      store.selectAvionId(ngrxStore.select(selectRouteParam('avionId')));
    },
  })),
);
