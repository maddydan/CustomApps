export type Booking = {
  id: string;
  patientName: string;
  patientEmail: string;
  serviceName: string;
  dateLabel: string;
  timeLabel: string;
  format: "Online" | "In person";
  status: "Confirmed";
};

export const upcomingBookings = [
  {
    id: "booking-1001",
    patientName: "Avery Chen",
    patientEmail: "avery.chen@example.com",
    serviceName: "Individual therapy",
    dateLabel: "Monday, Aug 10",
    timeLabel: "10:00 AM – 10:50 AM",
    format: "Online",
    status: "Confirmed",
  },
  {
    id: "booking-1002",
    patientName: "Jordan Lee",
    patientEmail: "jordan.lee@example.com",
    serviceName: "First consultation",
    dateLabel: "Wednesday, Aug 12",
    timeLabel: "1:30 PM – 1:50 PM",
    format: "Online",
    status: "Confirmed",
  },
  {
    id: "booking-1003",
    patientName: "Sam Rivera",
    patientEmail: "sam.rivera@example.com",
    serviceName: "Couples therapy",
    dateLabel: "Saturday, Aug 15",
    timeLabel: "9:00 AM – 10:00 AM",
    format: "In person",
    status: "Confirmed",
  },
] satisfies Booking[];
