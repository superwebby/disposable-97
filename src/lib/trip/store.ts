import { create } from "zustand";
import { persist } from "zustand/middleware";
import { beats, carById, resorts } from "./content";

export type Scene =
  | "cover"
  | "classifieds"
  | "kit"
  | "road"
  | "swap"
  | "arrival"
  | "base"
  | "buffet"
  | "tub"
  | "lifts"
  | "lift-ride"
  | "heli"
  | "machines"
  | "machine-ride"
  | "van"
  | "night"
  | "night-run"
  | "jet"
  | "abroad"
  | "notes";

export type Abandoned = {
  carId: string;
  where: string;
  how: "died" | "walked";
};

type Left = { gearId: string; where: string };

type TripData = {
  scene: Scene;
  returnScene: Scene;
  carId: string | null;
  abandoned: Abandoned[];
  gear: string[];
  draftGear: string[];
  leftBehind: Left[];
  miles: number;
  beat: number;
  swapMode: "died" | "trade" | null;
  resort: number;
  plate: string[];
  buffetKept: boolean;
  soaks: number;
  tubSeat: string | null;
  lifts: string[];
  activeLift: string | null;
  liftStep: number;
  heliDone: boolean;
  heliStep: number;
  machines: string[];
  activeMachine: string | null;
  cooked: boolean;
  nights: number;
  disguise: string | null;
  radar: boolean;
  nightPath: "lights" | "hike" | null;
  nightRun: string | null;
  nightStep: number;
  nightRadar: boolean;
  nightFace: string | null;
  nightLit: string[];
  hiked: string[];
  afterDark: number;
  abroad: string | null;
};

type TripActions = {
  wake: () => void;
  toggleDraft: (id: string) => void;
  claimCar: (id: string) => void;
  lockKit: () => void;
  drive: (mode: "gentle" | "hard") => void;
  beginTrade: () => void;
  takeCar: (id: string) => void;
  go: (scene: Scene) => void;
  toggleDish: (id: string) => void;
  chooseSeat: (id: string) => void;
  soak: () => void;
  startLift: (id: string) => void;
  advanceLift: () => void;
  unloadLift: () => void;
  openHeli: () => void;
  advanceHeli: () => void;
  finishHeli: () => void;
  openMachine: (id: string) => void;
  finishMachine: () => void;
  cook: () => void;
  setDisguise: (id: string) => void;
  toggleRadar: () => void;
  beginNight: (path: "lights" | "hike", runId: string) => void;
  advanceNight: () => void;
  finishNight: () => void;
  leavePiece: (id: string) => void;
  stayNight: () => void;
  rollOut: () => void;
  fly: (id: string) => void;
  openNotes: () => void;
  closeNotes: () => void;
  reset: () => void;
};

const initial: TripData = {
  scene: "cover",
  returnScene: "cover",
  carId: null,
  abandoned: [],
  gear: [],
  draftGear: [],
  leftBehind: [],
  miles: 0,
  beat: 0,
  swapMode: null,
  resort: -1,
  plate: [],
  buffetKept: false,
  soaks: 0,
  tubSeat: null,
  lifts: [],
  activeLift: null,
  liftStep: 0,
  heliDone: false,
  heliStep: 0,
  machines: [],
  activeMachine: null,
  cooked: false,
  nights: 0,
  disguise: null,
  radar: false,
  nightPath: null,
  nightRun: null,
  nightStep: 0,
  nightRadar: false,
  nightFace: null,
  nightLit: [],
  hiked: [],
  afterDark: 0,
  abroad: null,
};

function finishLeg(state: TripData, miles: number): Partial<TripData> {
  const nextBeat = state.beat + 1;
  if (nextBeat >= beats.length) {
    return {
      miles,
      beat: state.beat,
      scene: "arrival",
      resort: state.resort < 0 ? 0 : state.resort,
      swapMode: null,
    };
  }
  return { miles, beat: nextBeat, scene: "road", swapMode: null };
}

export const useTrip = create<TripData & TripActions>()(
  persist(
    (set) => ({
      ...initial,
      wake: () => set({ scene: "classifieds" }),
      toggleDraft: (id) =>
        set((state) => {
          if (state.draftGear.includes(id)) {
            return { draftGear: state.draftGear.filter((item) => item !== id) };
          }
          if (state.draftGear.length >= 4) return state;
          return { draftGear: [...state.draftGear, id] };
        }),
      claimCar: (id) => set({ carId: id, scene: "kit" }),
      lockKit: () =>
        set((state) => ({
          gear: state.draftGear,
          scene: "road",
          beat: 0,
        })),
      drive: (mode) =>
        set((state) => {
          const car = carById(state.carId);
          const beat = beats[state.beat];
          if (!car || !beat) return state;
          if (mode === "hard" && Math.random() < car.fragility) {
            return { scene: "swap", swapMode: "died" };
          }
          return finishLeg(state, state.miles + beat.gain);
        }),
      beginTrade: () => set({ scene: "swap", swapMode: "trade" }),
      takeCar: (id) =>
        set((state) => {
          const beat = beats[state.beat];
          const where = beat?.place ?? "the lot";
          const abandoned = state.carId
            ? [
                ...state.abandoned,
                {
                  carId: state.carId,
                  where,
                  how: state.swapMode === "died" ? ("died" as const) : ("walked" as const),
                },
              ]
            : state.abandoned;
          if (state.swapMode === "trade") {
            return { carId: id, abandoned, scene: "road", swapMode: null };
          }
          const miles = state.miles + (beat?.gain ?? 0);
          return { ...finishLeg(state, miles), carId: id, abandoned };
        }),
      go: (scene) => set({ scene }),
      toggleDish: (id) =>
        set((state) => ({
          plate: state.plate.includes(id)
            ? state.plate.filter((item) => item !== id)
            : [...state.plate, id],
          buffetKept: true,
        })),
      chooseSeat: (id) => set({ tubSeat: id }),
      soak: () => set((state) => ({ soaks: state.soaks + 1 })),
      startLift: (id) => set({ activeLift: id, liftStep: 0, scene: "lift-ride" }),
      advanceLift: () => set((state) => ({ liftStep: state.liftStep + 1 })),
      unloadLift: () =>
        set((state) => ({
          lifts:
            state.activeLift && !state.lifts.includes(state.activeLift)
              ? [...state.lifts, state.activeLift]
              : state.lifts,
          scene: "lifts",
        })),
      openHeli: () => set({ scene: "heli", heliStep: 0 }),
      advanceHeli: () => set((state) => ({ heliStep: state.heliStep + 1 })),
      finishHeli: () => set({ heliDone: true, scene: "base" }),
      openMachine: (id) => set({ activeMachine: id, scene: "machine-ride" }),
      finishMachine: () =>
        set((state) => ({
          machines:
            state.activeMachine && !state.machines.includes(state.activeMachine)
              ? [...state.machines, state.activeMachine]
              : state.machines,
          scene: "machines",
        })),
      cook: () => set({ cooked: true }),
      setDisguise: (id) => set({ disguise: id }),
      toggleRadar: () => set((state) => ({ radar: !state.radar })),
      beginNight: (path, runId) =>
        set((state) => ({
          nightPath: path,
          nightRun: runId,
          nightStep: 0,
          nightRadar: state.radar,
          nightFace: state.disguise,
          scene: "night-run",
        })),
      advanceNight: () => set((state) => ({ nightStep: state.nightStep + 1 })),
      finishNight: () =>
        set((state) => {
          const lit =
            state.nightPath === "lights" &&
            state.nightRun &&
            !state.nightLit.includes(state.nightRun)
              ? [...state.nightLit, state.nightRun]
              : state.nightLit;
          const hiked =
            state.nightPath === "hike" &&
            state.nightRun &&
            !state.hiked.includes(state.nightRun)
              ? [...state.hiked, state.nightRun]
              : state.hiked;
          return {
            nightLit: lit,
            hiked,
            afterDark: state.afterDark + 1,
            scene: "night",
          };
        }),
      leavePiece: (id) =>
        set((state) => {
          const where = resorts[state.resort]?.name ?? "the lot";
          if (!state.gear.includes(id)) return state;
          return {
            gear: state.gear.filter((item) => item !== id),
            leftBehind: [...state.leftBehind, { gearId: id, where }],
          };
        }),
      stayNight: () => set((state) => ({ nights: state.nights + 1, cooked: false })),
      rollOut: () =>
        set((state) => {
          const next = state.resort + 1;
          if (next >= resorts.length) {
            return { nights: state.nights + 1, scene: "jet" };
          }
          return {
            resort: next,
            nights: state.nights + 1,
            cooked: false,
            scene: "arrival",
          };
        }),
      fly: (id) => set({ abroad: id, scene: "abroad" }),
      openNotes: () =>
        set((state) => ({
          returnScene: state.scene === "notes" ? state.returnScene : state.scene,
          scene: "notes",
        })),
      closeNotes: () =>
        set((state) => ({
          scene:
            state.returnScene === "notes" || state.returnScene === "cover"
              ? "base"
              : state.returnScene,
        })),
      reset: () => set({ ...initial }),
    }),
    { name: "disposable-97", skipHydration: true },
  ),
);
