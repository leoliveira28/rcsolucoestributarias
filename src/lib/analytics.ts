/**
 * Conversões para o tráfego pago.
 * Os pixels (Meta, Google Ads, GA4) são configurados em site.ts; enquanto
 * os IDs não forem preenchidos, estas funções são no-op e nenhum script
 * de terceiros é carregado.
 */
type PixelWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export function trackConversion(name: string) {
  if (typeof window === "undefined") return;
  const w = window as PixelWindow;
  w.fbq?.("track", name);
  w.gtag?.("event", "conversao", { nome: name });
}
