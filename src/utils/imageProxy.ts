/**
 * Utility to proxy image URLs that have hotlinking protections (e.g., Shopify CDN or australian-brand.com)
 * through a reliable CDN image proxy (wsrv.nl).
 */
export function getProxyImageUrl(url: string): string {
  if (!url) return "";
  
  if (url.includes("australian-brand.com")) {
    // Use wsrv.nl to proxy and optimize the image
    // wsrv.nl will strip the referer header and fetch the image, avoiding the 403 Forbidden
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=800&fit=cover`;
  }
  
  return url;
}
