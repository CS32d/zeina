import { create } from "zustand";

export interface RegistrationState {
  fullName: string;
  phone: string;
  password: string;
  idFront: File | null;
  idBack: File | null;
  setAccount: (
    data: { fullName: string; phone: string; password: string },
  ) => void;
  setIdFront: (file: File | null) => void;
  setIdBack: (file: File | null) => void;
  reset: () => void;
}

const initialState = {
  fullName: "",
  phone: "",
  password: "",
  idFront: null,
  idBack: null,
};

/**
 * Holds the registration data between the three steps
 * (account, identity documents, review). Kept in memory only.
 */
export const useRegistrationStore = create<RegistrationState>((set) => ({
  ...initialState,
  setAccount: (data) => set(data),
  setIdFront: (idFront) => set({ idFront }),
  setIdBack: (idBack) => set({ idBack }),
  reset: () => set(initialState),
}));
