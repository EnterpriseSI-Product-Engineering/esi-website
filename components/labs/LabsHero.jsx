import Image from "next/image";
import { LabsVector } from "@/assets";

export default function LabsHero() {
  return (
    <div className="bg-[#f2efe4]">
      <section className="relative lg:pb-40 bg-[#f9f7ef]">

        <div className="relative px-4 mx-auto container">
          <div className="grid grid-cols-1 gap-y-4 lg:items-center lg:grid-cols-2 xl:grid-cols-2">
            <div className="text-center xl:col-span-1 lg:text-left md:px-16 lg:px-0 xl:pr-20">
              <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight font-pj">
                Empowering Your Teams with Practical Training Labs
              </h1>
              <p className="mt-2 text-lg text-gray-600 sm:mt-6 font-inter">
                At EnterpriseSI, we provide hands-on training labs designed to
                upskill professionals with real-world cloud and technology
                solutions. Our training modules are crafted to ensure your teams
                write clean, efficient, and production-ready code while
                understanding the underlying business impact.
              </p>

              <a
                href="#list-of-labs"
                className="inline-flex px-8 py-4 mt-8 text-lg font-bold text-white transition-all duration-200 bg-gray-900 border border-transparent rounded sm:mt-10 font-pj hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                role="button"
              >
                Explore our Labs
              </a>
            </div>

            <div className="xl:col-span-1">
              <Image className="w-full h-auto mx-auto" src={LabsVector} alt="" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
