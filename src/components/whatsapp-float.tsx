import { WaLink } from "@/components/wa-link";
import { WhatsAppIcon } from "@/components/icons";

/** Botão flutuante de WhatsApp, visível em todas as telas. */
export function WhatsappFloat() {
  return (
    <WaLink className="wa-float" message={undefined}>
      <WhatsAppIcon width={26} height={26} />
      <span className="visually-hidden">Abrir conversa no WhatsApp</span>
    </WaLink>
  );
}
