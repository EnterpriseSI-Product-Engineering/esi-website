import { notFound } from "next/navigation";
import Checkout from "@/components/checkout/Checkout";
import { getProgram, programs } from "@/data/programs";

export const metadata = { title: "Checkout - EnterpriseSI", robots: { index: false } };

export const generateStaticParams = () => programs.filter((p) => !p.comingSoon).map((p) => ({ course: p.slug }));

export default async function Page({ params }) {
  const program = getProgram((await params).course);
  if (!program || program.comingSoon) notFound();
  return (
    <Checkout slug={program.slug} title={program.title} price={program.price} />
  );
}
