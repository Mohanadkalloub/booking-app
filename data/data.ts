export interface IBooking {
  id: number;
  name: string;
  date: string;
  status: "Pending" | "Approved";
}

export const bookingData: IBooking[] = [
  {
    id: 1,
    name: "John Doe",
    date: "2026-02-01",
    status: "Pending",
  },
  {
    id: 2,
    name: "Jane Smith",
    date: "2026-02-03",
    status: "Approved",
  },
];
