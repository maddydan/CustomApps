export type Service = {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  priceCents: number;
  format: string;
};

export const services = [
  {
    id: "individual-therapy",
    name: "Individual therapy",
    description:
      "A focused space to work through anxiety, transitions, and the patterns keeping you stuck.",
    durationMinutes: 50,
    priceCents: 16500,
    format: "Online or in person",
  },
  {
    id: "couples-therapy",
    name: "Couples therapy",
    description:
      "Support for partners who want to communicate with more honesty, care, and clarity.",
    durationMinutes: 60,
    priceCents: 21000,
    format: "Online or in person",
  },
  {
    id: "consultation",
    name: "First consultation",
    description:
      "A brief conversation to ask questions and see whether working together feels right.",
    durationMinutes: 20,
    priceCents: 0,
    format: "Online",
  },
] satisfies Service[];
