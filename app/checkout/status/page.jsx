import { Suspense } from "react";
import PaymentStatus from "@/components/checkout/PaymentStatus";

export const metadata = { title: "Payment status - EnterpriseSI", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <PaymentStatus />
    </Suspense>
  );
}
