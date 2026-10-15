/**
 * Contract specification for ProgressBar status indicators across all framework adapters.
 */
export interface BaseProgressBarProps {
  /**
   * Current numerical progress percentage value (0 to 100).
   * @default 0
   */
  value?: number;
  /**
   * Whether to display numerical value text inside the progress track.
   * @default false
   */
  showValue?: boolean;
  /**
   * Animation mode ('determinate' for quantifiable percentage, 'indeterminate' for loading activity).
   * @default 'determinate'
   */
  mode?: "determinate" | "indeterminate";
}
