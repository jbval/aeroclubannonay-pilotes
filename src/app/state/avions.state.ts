import { computed, effect } from '@angular/core';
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
import { Avion, Avions as AvionsModel } from '../models/avion';

const initialState = {
  //avions: [] as Avion[],
  selectedAvion: null as Avion | null,
};
export const AvionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withProps(() => ({
    // Le httpResource est porté directement par le store
    _avionsResource: httpResource<AvionsModel>(() => '/avions.json', {
      defaultValue: [],
    }),
  })),
  withComputed((store =>
  ({
      avions: computed(() => store._avionsResource.value()),
    avionsIsLoading: computed(() => store._avionsResource.isLoading()),
    avionsError: computed(() => store._avionsResource.error()),
  })
  )),
  withMethods((store) => ({
    selectAvion(avion: Avion) {
      patchState(store, { selectedAvion: avion });
    },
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
);
