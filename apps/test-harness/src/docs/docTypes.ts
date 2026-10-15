export type ComponentCategory = "Buttons" | "Forms" | "Displays" | "Overlays" | "Data & Layout";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface PlaygroundControls {
  variant?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  text?: string;
}

export interface ComponentDoc {
  id: string;
  name: string;
  category: ComponentCategory;
  description: string;
  defaultControls: PlaygroundControls;
  availableVariants?: string[];
  availableSizes?: ("sm" | "md" | "lg")[];
  hasDisabled?: boolean;
  props: PropDoc[];
  renderPreview: (controls: PlaygroundControls) => React.ReactNode;
  generateReactCode: (controls: PlaygroundControls) => string;
  generateVueCode: (controls: PlaygroundControls) => string;
}
