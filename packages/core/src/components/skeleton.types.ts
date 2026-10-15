/**
 * Contract specification for Skeleton placeholder shapes across all framework adapters.
 */
export interface BaseSkeletonProps {
  /**
   * Geometric shape of the placeholder element ('rectangle' or 'circle').
   * @default 'rectangle'
   */
  shape?: "rectangle" | "circle";
  /**
   * Universal sizing dimension applied to both width and height (especially for circles).
   */
  size?: string;
  /**
   * CSS width dimension of the skeleton container (e.g. '100%', '4rem').
   * @default '100%'
   */
  width?: string;
  /**
   * CSS height dimension of the skeleton container (e.g. '1rem', '20px').
   * @default '1rem'
   */
  height?: string;
  /**
   * Custom CSS border-radius corner rounding override.
   */
  borderRadius?: string;
  /**
   * Shimmer animation pattern ('wave' or 'none').
   * @default 'wave'
   */
  animation?: "wave" | "none";
}
