import type { BaseCheckboxProps } from "@rivet-kit/core";
interface Props extends BaseCheckboxProps {
    checked?: boolean;
    id?: string;
    class?: string;
    onchange?: (e: Event) => void;
}
declare const Checkbox: import("svelte").Component<Props, {}, "checked">;
type Checkbox = ReturnType<typeof Checkbox>;
export default Checkbox;
