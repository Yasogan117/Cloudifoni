"use client";

import { create } from "zustand";

type SiteState = {
  /** Service preselected via "Enquire now" buttons */
  service: string;
  setService: (service: string) => void;
  /** Admin console sheet */
  adminOpen: boolean;
  setAdminOpen: (open: boolean) => void;
};

export const useSiteStore = create<SiteState>((set) => ({
  service: "",
  setService: (service) => set({ service }),
  adminOpen: false,
  setAdminOpen: (adminOpen) => set({ adminOpen }),
}));

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
