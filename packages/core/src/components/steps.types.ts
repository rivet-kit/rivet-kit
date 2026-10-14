export interface BaseStepItem {
  label?: string;
}

export interface BaseStepsProps {
  model?: BaseStepItem[];
  activeIndex?: number;
  activeStep?: number;
  readonly?: boolean;
}

export type StepItem = BaseStepItem;
