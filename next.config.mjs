// Antes era next.config.ts. Se cambió a .mjs (JavaScript plano, sin
// TypeScript) porque el servidor de build de Hostinger no puede cargar el
// binario nativo de SWC (GLIBC muy vieja / musl roto) y eso tumbaba el
// deploy justo al intentar transformar un next.config.ts — un .mjs no
// necesita ese paso de transformación, Node.js lo importa directo. Ver
// commit que agrega este archivo para el detalle completo del error.
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
};

export default nextConfig;
