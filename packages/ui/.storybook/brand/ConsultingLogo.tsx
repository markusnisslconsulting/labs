/// <reference types="vite/client" />
import { consulting } from "@markusnisslconsulting/brand";
import whiteLogo from "@markusnisslconsulting/brand/logos/white.webp";

export function ConsultingLogo() {
  return (
    <img
      src={whiteLogo}
      alt="Markus Nissl"
      width={consulting.logo.width}
      height={consulting.logo.height}
      style={{
        display: "block",
        height: "auto",
        width: "var(--mn-logo-width, 6.185rem)",
      }}
    />
  );
}
