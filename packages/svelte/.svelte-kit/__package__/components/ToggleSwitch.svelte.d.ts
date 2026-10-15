import type { BaseToggleSwitchProps } from "@rivet-kit/core";
interface Props extends BaseToggleSwitchProps {
    checked?: boolean;
    id?: string;
    class?: string;
    onchange?: (checked: boolean) => void;
}
declare const ToggleSwitch: import("svelte").Component<Props, {}, "checked">;
type ToggleSwitch = ReturnType<typeof ToggleSwitch>;
export default ToggleSwitch;
