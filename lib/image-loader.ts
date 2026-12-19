import type { ImageLoaderProps } from "next/image";

/**
 * Custom Next.js image loader used exclusively during static export
 * (GITHUB_PAGES=true) so local public/images/* assets resolve cleanly
 * on GitHub Pages without requiring a Next.js image optimization server.
 */
export default function githubPagesImageLoader({
  src,
}: ImageLoaderProps): string {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src;
  }
  return src.startsWith("/") ? src : `/${src}`;
}
