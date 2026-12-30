import { create } from "zustand";
type Draft = {
  meal: string;
  note: string;
  setMeal: (meal: string) => void;
  setNote: (note: string) => void;
  clear: () => void;
};
export const useDraft = create<Draft>((set) => ({
  meal: "早餐",
  note: "",
  setMeal: (meal) => set({ meal }),
  setNote: (note) => set({ note }),
  clear: () => set({ note: "", meal: "早餐" }),
}));
