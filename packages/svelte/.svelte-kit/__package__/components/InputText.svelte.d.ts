import type { BaseInputTextProps } from "@rivet-kit/core";
interface Props extends BaseInputTextProps {
    value?: string;
    type?: string;
    id?: string;
    placeholder?: string;
    class?: string;
    oninput?: (e: Event) => void;
    onchange?: (e: Event) => void;
}
declare const InputText: import("svelte").Component<Props, {}, "value">;
type InputText = ReturnType<typeof InputText>;
export default InputText;
