import { create } from "zustand";
import { useAuthStore } from "@/stores/auth.store";

interface RegistrationState {
  /** ID card, front side. */
  front: File | null;
  /** ID card, back side. */
  back: File | null;
  setFront: (file: File | null) => void;
  setBack: (file: File | null) => void;
  reset: () => void;
}

export const useRegistrationStore = create<RegistrationState>(
  (set) => ({
    front: null,
    back: null,
    setFront: (front) => set({ front }),
    setBack: (back) => set({ back }),
    reset: () => set({ front: null, back: null }),
  })
);

const unsubscribe = useAuthStore.subscribe((state, previous) => {
  if (state.revision !== previous.revision) {
    useRegistrationStore.getState().reset();
  }
});

if (import.meta.hot) {
  import.meta.hot.dispose(unsubscribe);
}
