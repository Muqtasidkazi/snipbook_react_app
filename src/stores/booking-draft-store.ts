import { create } from 'zustand';

type BookingDraft = {
  branchId: string | null;
  serviceIds: string[];
  professionalId: string | null;
  startsAt: string | null;
};

type BookingDraftState = BookingDraft & {
  updateDraft: (draft: Partial<BookingDraft>) => void;
  clearDraft: () => void;
};

const emptyDraft: BookingDraft = {
  branchId: null,
  serviceIds: [],
  professionalId: null,
  startsAt: null,
};

export const useBookingDraftStore = create<BookingDraftState>((set) => ({
  ...emptyDraft,
  updateDraft: (draft) => set(draft),
  clearDraft: () => set(emptyDraft),
}));
