import { create } from "zustand";
import { useAuthStore } from "@/stores/auth.store";

interface RegistrationState {
  image: File | null;
  setImage: (image: File | null) => void;
  reset: () => void;
}

export const useRegistrationStore = create<RegistrationState>(
  (set) => ({
    image: null,
    setImage: (image) => set({ image }),
    reset: () => set({ image: null }),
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
