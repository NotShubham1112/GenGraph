"use client";

import React from "react";
import CardNav, { CardNavItem } from "@/components/ui/card-nav";

const navItems: CardNavItem[] = [
  {
    label: "About",
    bgColor: "oklch(0.12 0 0)", // Mistral Dark
    textColor: "#fff",
    links: [
      { label: "Company", href: "/#about", ariaLabel: "About GenGraph" },
      { label: "Blog", href: "/#blog", ariaLabel: "GenGraph Blog" },
      { label: "Careers", href: "/#careers", ariaLabel: "Join GenGraph" }
    ]
  },
  {
    label: "Solutions",
    bgColor: "oklch(0.65 0.24 35)", // Mistral Orange
    textColor: "#fff",
    links: [
      { label: "Data Quality", href: "/#features", ariaLabel: "Data Quality Solutions" },
      { label: "Model Monitoring", href: "/#monitoring", ariaLabel: "Monitoring Solutions" },
      { label: "Case Studies", href: "/#cases", ariaLabel: "Success Stories" }
    ]
  },
  {
    label: "Connect",
    bgColor: "oklch(0.15 0.01 90)", // Muted Dark
    textColor: "#fff",
    links: [
      { label: "Contact Us", href: "/#contact", ariaLabel: "Contact Support" },
      { label: "Twitter", href: "https://twitter.com/gengraph", ariaLabel: "GenGraph Twitter" },
      { label: "GitHub", href: "https://github.com/gengraph", ariaLabel: "GenGraph GitHub" }
    ]
  }
];

const Navbar = () => {
  return (
    <CardNav
      logo="/logo.svg"
      logoAlt="GenGraph Logo"
      title="GenGraph"
      items={navItems}
      baseColor="oklch(0.15 0.01 90)"
      menuColor="oklch(0.98 0.01 90)"
      buttonBgColor="oklch(0.65 0.24 35)"
      buttonTextColor="oklch(0.98 0.01 90)"
      className="!fixed"
    />
  );
};

export default Navbar;
