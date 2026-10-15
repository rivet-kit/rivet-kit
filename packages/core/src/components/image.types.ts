/**
 * Contract specification for enhanced Image primitives across all framework adapters.
 */
export interface BaseImageProps {
  /**
   * Source URL address of the image asset.
   */
  src?: string;
  /**
   * Accessible alternative text describing image content.
   */
  alt?: string;
  /**
   * Explicit width attribute or CSS dimension.
   */
  width?: string | number;
  /**
   * Explicit height attribute or CSS dimension.
   */
  height?: string | number;
  /**
   * Whether clicking the image displays a full-screen preview lightbox overlay.
   * @default false
   */
  preview?: boolean;
}
