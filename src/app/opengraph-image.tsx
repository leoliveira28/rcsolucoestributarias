import { ImageResponse } from "next/og";

export const alt =
  "RC Soluções Tributárias · Redução de INSS, PIS e COFINS em até 20% com créditos já julgados e homologados";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#100e0c",
          padding: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "2px solid #e5c573",
            padding: 56,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 30,
                height: 30,
                background: "#e5c573",
                borderRadius: 30,
              }}
            />
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#ffffff",
              }}
            >
              RC Soluções Tributárias
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                fontSize: 84,
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: -2,
                color: "#ffffff",
                maxWidth: 960,
              }}
            >
              Crédito já julgado e homologado é moeda no caixa da empresa.
            </div>
            <div style={{ fontSize: 36, color: "#cfb784" }}>
              Redução de INSS, PIS e COFINS · Gestão tributária e contábil
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 28,
              color: "#cfb784",
              borderTop: "2px solid #e5c573",
              paddingTop: 24,
            }}
          >
            <div>rcsolucoestributarias.com.br</div>
            <div style={{ color: "#e5c573", fontWeight: 700 }}>
              até 20% · sem risco de glosa
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
