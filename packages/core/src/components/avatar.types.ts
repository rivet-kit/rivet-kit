/**
 * Contract specification for Avatar components across all framework adapters.
 */
export interface BaseAvatarProps {
  /**
   * Text initials or letter rendered when no image is supplied.
   */
  label?: string;
  /**
   * Name of an icon glyph to display inside the avatar container.
   */
  icon?: string;
  /**
   * URL address of an image to render inside the avatar container.
   */
  image?: string;
  /**
   * Sizing scale of the avatar.
   * @default 'normal'
   */
  size?: "normal" | "large" | "xlarge" | string;
  /**
   * Geometric border shape of the avatar ('square' or 'circle').
   * @default 'square'
   */
  shape?: "square" | "circle";
}
