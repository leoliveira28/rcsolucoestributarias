import Link from "next/link";
import Image from "next/image";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";

export function SiteFooter() {
  // Fixo porque a página é estática; atualizar anualmente.
  const year = 2026;

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand" aria-label={`${site.name} — início`}>
              <Image
                src="/images/logo-rc-mark.png"
                alt=""
                width={670}
                height={385}
                style={{ height: "3.25rem", width: "auto" }}
              />
            </Link>
            <p className="footer-tagline">
              {site.tagline}.
            </p>
            <div className="footer-social">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <div className="footer-contact">
            <span className="label">Contato</span>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp · {site.whatsappDisplay}
            </a>
            <span>
              {site.units.map((unit) => unit.city.split("/")[0]).join(" · ")} ·
              atendimento em todo o Brasil
            </span>
            {site.cnpj ? <span>CNPJ {site.cnpj}</span> : null}
          </div>
        </div>

        <nav className="footer-nav" aria-label="Seções">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/#contato">Contato</Link>
        </nav>

        <div className="footer-legal">
          <p>
            As informações deste site têm caráter informativo e não configuram
            aconselhamento tributário. Cada caso é analisado individualmente.
          </p>
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
