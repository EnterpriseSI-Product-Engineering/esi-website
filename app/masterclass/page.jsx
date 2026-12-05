import { notFound } from "next/navigation";
// import Masterclass from "@/views/Masterclass";

export const metadata = {
  title: "Masterclass | EnterpriseSI",
  description:
    "2-hour live AI masterclasses for engineering, product and client-facing teams.",
};

export default function Page() {
  // Hidden for now — uncomment Masterclass import and return below when ready to launch
  notFound();
  // return <Masterclass />;
}
