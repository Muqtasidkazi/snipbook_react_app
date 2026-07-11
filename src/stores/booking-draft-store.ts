import { create } from 'zustand';

type BookingDraft = {
  idempotencyKey: string;
  storeSlug: string | null;
  branchId: string | null;
  serviceIds: string[];
  professionalId: string | null;
  startsAt: string | null;
  endsAt: string | null;
  notes: string;
  paymentPreference: 'pay_at_salon' | 'deposit' | 'full_payment';
};

type BookingDraftState = BookingDraft & {
  updateDraft: (draft: Partial<BookingDraft>) => void;
  clearDraft: () => void;
};

const makeEmptyDraft = (): BookingDraft => ({
  idempotencyKey: `booking-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  storeSlug: null,
  branchId: null,
  serviceIds: [],
  professionalId: null,
  startsAt: null,
  endsAt: null,
  notes: '',
  paymentPreference: 'pay_at_salon',
});

export const useBookingDraftStore = create<BookingDraftState>((set) => ({
  ...makeEmptyDraft(),
  updateDraft: (draft) => set(draft),
  clearDraft: () => set(makeEmptyDraft()),
}));
