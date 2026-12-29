import Image, { type ImageProps } from "next/image";
import MatrixRain from "@/components/MatrixRain";

/**
 * Imagem na paleta do site: duas cores tiradas dos tokens do tema, chuva de
 * caracteres e linhas de CRT, tudo em CSS sobre o arquivo original. Com mouse,
 * passar por cima "decodifica" as cores reais.
 *
 * bright: para telas de fundo claro. No tema escuro elas são invertidas, senão
 * virariam um bloco de verde.
 */
export default function MatrixImage({
  bright = false,
  className = "",
  alt,
  ...image
}: ImageProps & { bright?: boolean }) {
  return (
    <div className={`matrix-img ${bright ? "matrix-img-bright" : ""}`}>
      <Image {...image} alt={alt} className={`matrix-img-tone ${className}`} />
      <MatrixRain className="matrix-img-rain" />
      <Image {...image} alt="" aria-hidden className={`matrix-img-original ${className}`} />
    </div>
  );
}
