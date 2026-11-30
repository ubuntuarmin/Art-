export const SITE_NAME = "Beyond the Canvas Art Studio";
export const SITE_URL = "https://farnazartstudio.com";
export const DEFAULT_DESCRIPTION =
  "Beyond the Canvas by Farnaz Amin offers affordable oil painting, sketching, acrylic, watercolor, resin art, camps, and self paced lessons in Katy, TX.";

export const SOCIAL_IMAGE_PATH = "/images/Slideshow/1.1.webp";

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
