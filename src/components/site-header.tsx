"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";
import { WaLink } from "@/components/wa-link";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/icons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-bar">
        <Link href="/" className="brand" aria-label={`${site.name} — início`}>
          <Image
            src="/images/logo-rc-mark.png"
            alt=""
            width={670}
            height={385}
            priority
            style={{ height: "3rem", width: "auto" }}
          />
        </Link>

        <nav className="header-nav" aria-label="Principal">
          {nav.map((item, index) => (
            <Link key={item.href} href={item.href}>
              <span className="nav-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </Link>
          ))}
          <WaLink className="btn btn-gold">
            <WhatsAppIcon />
            WhatsApp
          </WaLink>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div id="menu-mobile" className="mobile-menu" data-open={open}>
        <nav aria-label="Menu">
          {nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              <span className="nav-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </Link>
          ))}
          <WaLink className="btn btn-gold">
            <WhatsAppIcon />
            Falar com um especialista
          </WaLink>
        </nav>
      </div>
    </header>
  );
}
