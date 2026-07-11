export type AvailabilitySlot = {
  startAt: string;
  endAt: string;
  localStartTime: string;
  localEndTime: string;
  available: boolean;
};
export type AvailabilityDay = {
  storeId: string;
  serviceId: string;
  barberId: string;
  date: string;
  timeZone: string;
  serviceDurationMinutes: number;
  minimumLeadTimeMinutes: number;
  slots: AvailabilitySlot[];
};
