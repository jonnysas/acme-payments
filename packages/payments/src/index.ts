export type PaymentStatus = "paid" | "declined" | "refunded";

export interface Payment {
  id: string;
  status: PaymentStatus;
}

export function getPayment(id: string): Payment {
  return { id, status: "paid" };
}
