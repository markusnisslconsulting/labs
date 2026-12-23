/** Qualify build-owned URLs without changing document or fragment navigation. */
export function siteEntry(html: string, prefix: string): string {
  return html.replace(
    /((?:src|href)=(["']))\.\/(?=assets\/|(?:favicon\.svg|logo\.webp)(?:["'?#]))/g,
    `$1${prefix}/`,
  );
}
