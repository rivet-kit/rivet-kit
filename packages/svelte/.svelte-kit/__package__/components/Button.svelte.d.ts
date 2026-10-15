import type { BaseButtonProps } from "@rivet-kit/core";
import type { Snippet } from "svelte";
interface Props extends Partial<BaseButtonProps> {
    label?: string;
    icon?: string;
    type?: "button" | "submit" | "reset";
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
}
declare const Button: import("svelte").Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
