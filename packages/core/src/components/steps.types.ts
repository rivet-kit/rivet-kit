/**
 * Data item representing a step stage in a sequential Steps workflow.
 */
export interface BaseStepItem {
  /**
   * Title text label describing this workflow step.
   */
  label?: string;
}

/**
 * Contract specification for Steps progress indicators across all framework adapters.
 */
export interface BaseStepsProps {
  /**
   * Array of sequential step item models.
   */
  model?: BaseStepItem[];
  /**
   * Zero-based index of the currently active step.
   * @default 0
   */
  activeIndex?: number;
  /**
   * Alias for activeIndex.
   * @default 0
   */
  activeStep?: number;
  /**
   * Whether steps cannot be clicked directly by users.
   * @default false
   */
  readonly?: boolean;
}

/**
 * Convenience alias for BaseStepItem.
 */
export type StepItem = BaseStepItem;
