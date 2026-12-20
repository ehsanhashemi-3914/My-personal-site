import { create } from "zustand";
import type { Work } from "@/content/works";

export type Locale = "en" | "fa";

export type SectionId =
  | "hero"
  | "works"
  | "about"
  | "skills"
  | "journey"
  | "contact";

interface AppState {
  locale: Locale;
  setLocale: (locale: Locale) => void;

  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;

  /** The sample open in the detail dialog. Set from the hero or the shelves. */
  openWork: Work | null;
  setOpenWork: (work: Work | null) => void;

  /** The sample a visitor asked to order; the contact form starts from it. */
  inquiry: Work | null;
  setInquiry: (work: Work | null) => void;
}

export const useStore = create<AppState>((set) => ({
  locale: "en",
  setLocale: (locale) => set({ locale }),

  activeSection: "hero",
  setActiveSection: (activeSection) => set({ activeSection }),

  openWork: null,
  setOpenWork: (openWork) => set({ openWork }),

  inquiry: null,
  setInquiry: (inquiry) => set({ inquiry }),
}));
