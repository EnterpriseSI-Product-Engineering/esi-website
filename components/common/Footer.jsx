"use client";

import { useState, useEffect } from "react";
import { Linkedin } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Reveal } from "@/components/common/ScrollEffects";



const GROUPS = [
  {
    title: "Company",
    links: [
      ["Home", "/"],
      ["About us", "https://enterprisesi.co/about-us"],
    ],
  },
  {
    title: "Products",
    links: [
      [
        "AI Builder Playground",
        "https://enterprisesi.co/product/agentic-ai-builder-playground",
      ],
      [
        "Business Pilot Accelerators",
        "https://enterprisesi.co/product/agentic-ai-business-pilot-accelerators",
      ],
    ],
  },
  {
    title: "Solutions",
    links: [
      [
        "AI Talent Strategy",
        "https://enterprisesi.co/solutions/ai-talent-transformation-strategy",
      ],
      [
        "Business AI Programs",
        "https://enterprisesi.co/solutions/business-ai-programs",
      ],
      [
        "Technical AI Programs",
        "https://enterprisesi.co/solutions/technical-ai-programs",
      ],
    ],
  },
];

const Footer = () => {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="footer border-t border-neutral-300/80 bg-[#f9f7ef]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 md:px-6 md:pt-14 md:pb-8 lg:px-8 lg:pt-16 lg:pb-8">
        <div className="grid gap-8 md:grid-cols-[1.25fr_2fr] lg:grid-cols-[1.25fr_2fr] lg:gap-12">
          <Reveal y={30}>
            <a
              href="/"
              className="flex items-center gap-2"
              aria-label="EnterpriseSI home"
            >
              <img
                src="/logo/android-chrome-512x512.png"
                alt=""
                className="h-8 w-8"
              />
              <span className="font-heading text-xl font-semibold">
                EnterpriseSI
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-ploy-text-secondary md:mt-5">
              Agentic AI accelerators, secure builder playgrounds, and talent
              transformation for enterprise adoption.
            </p>
            <a
              href="https://www.linkedin.com/company/enterprisesi"
              aria-label="EnterpriseSI on LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-button border border-ploy-border-primary p-2.5 text-ploy-text-secondary hover:text-ploy-text-primary md:mt-6"
            >
              <Linkedin size={18} />
            </a>
          </Reveal>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:gap-8">
            {GROUPS.map((group, index) => (
              <Reveal y={30} delay={(index + 1) * 0.1} key={group.title}>
                <h3 className="text-sm font-semibold">{group.title}</h3>
                <ul className="mt-4 space-y-3 md:mt-5">
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-ploy-text-secondary transition-colors hover:text-ploy-text-primary"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-4 border-t border-ploy-border-primary pt-3 text-xs text-ploy-text-secondary md:mt-6 md:pt-4 text-center pb-0">
          <p>© 2025-{year} EnterpriseSI, a brand of Intelligent Systems Private Limited. All rights reserved.</p>
          <p className="mt-1.5 text-[11px] opacity-60">
            CIN: U62090KA2025PTC210049 &nbsp;|&nbsp; MSME: UDYAM-KR-03-0632473 &nbsp;|&nbsp; GSTIN: 29AAICI4872M1ZT
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
