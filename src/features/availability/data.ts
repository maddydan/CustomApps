export type DayAvailability = {
  day: string;
  enabled: boolean;
  startTime: string;
  endTime: string;
};

export const generalAvailability = [
  { day: "Monday", enabled: true, startTime: "9:00 AM", endTime: "4:00 PM" },
  { day: "Tuesday", enabled: true, startTime: "10:00 AM", endTime: "6:00 PM" },
  { day: "Wednesday", enabled: true, startTime: "9:00 AM", endTime: "4:00 PM" },
  { day: "Thursday", enabled: true, startTime: "10:00 AM", endTime: "6:00 PM" },
  { day: "Friday", enabled: false, startTime: "9:00 AM", endTime: "2:00 PM" },
  { day: "Saturday", enabled: true, startTime: "9:00 AM", endTime: "12:00 PM" },
  { day: "Sunday", enabled: false, startTime: "9:00 AM", endTime: "12:00 PM" },
] satisfies DayAvailability[];

export const timeOptions = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
] as const;
