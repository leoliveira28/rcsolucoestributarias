"use client";

import type { ReactNode } from "react";
import { waLink } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

type WaLinkProps = {
  className?: string;
  /** Mensagem pré-preenchida; omitir para usar a mensagem padrão do site */
  message?: string;
  children: ReactNode;
};

/**
 * Âncora de WhatsApp com rastreio de conversão.
 * O evento só dispara quando há pixel configurado (no-op caso contrário).
 */
export function WaLink({ className, message, children }: WaLinkProps) {
  return (
    <a
      className={className}
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConversion("Contact")}
    >
      {children}
    </a>
  );
}
