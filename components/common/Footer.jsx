"use client";

import { useState, useEffect } from "react";
import { Linkedin } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/common/ScrollEffects";
import { footerGroups as GROUPS } from "@/data/navigation";
import { SOCIAL_PROFILES, SITE_NAME, LEGAL_NAME } from "@/lib/site";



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
            <Link
              href="/"
              className="flex items-center gap-2"
              aria-label="EnterpriseSI home"
            >
              <Image
                src="/logo/android-chrome-512x512.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="font-heading text-xl font-semibold">
                EnterpriseSI
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-ploy-text-secondary md:mt-5">
              Agentic AI accelerators, secure builder playgrounds, and talent
              transformation for enterprise adoption.
            </p>
            <a
              href={SOCIAL_PROFILES.linkedin}
              aria-label="EnterpriseSI on LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-button border border-ploy-border-primary p-2.5 text-ploy-text-secondary hover:text-ploy-text-primary md:mt-6"
            >
              <Linkedin size={18} />
            </a>
          </Reveal>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 md:gap-8">
            {GROUPS.map((group, index) => (
              <Reveal y={30} delay={(index + 1) * 0.1} key={group.title}>
                <h2 className="text-sm font-semibold">{group.title}</h2>
                <ul className="mt-4 space-y-3 md:mt-5">
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-ploy-text-secondary transition-colors hover:text-ploy-text-primary"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-4 border-t border-ploy-border-primary pt-3 text-xs text-ploy-text-secondary md:mt-6 md:pt-4 text-center pb-0">
          <p>© 2025-{year} {SITE_NAME}, a brand of {LEGAL_NAME}. All rights reserved.</p>
          <p className="mt-1.5 text-[11px] opacity-60">
            CIN: U62090KA2025PTC210049 &nbsp;|&nbsp; MSME: UDYAM-KR-03-0632473 &nbsp;|&nbsp; GSTIN: 29AAICI4872M1ZT
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
