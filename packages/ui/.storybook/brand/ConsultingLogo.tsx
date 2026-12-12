/// <reference types="vite/client" />
import { consulting } from "@labs/brand";
import whiteLogo from "@labs/brand/logos/white.webp";

export function ConsultingLogo() {
  return (
    <img
      src={whiteLogo}
      alt="Markus Nissl"
      width={consulting.logo.width}
      height={consulting.logo.height}
      style={{ display: "block", height: "3rem", width: "auto" }}
    />
  );
}
