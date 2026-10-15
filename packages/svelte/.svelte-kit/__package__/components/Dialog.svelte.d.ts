import type { BaseDialogProps } from "@rivet-kit/core";
import type { Snippet } from "svelte";
interface Props extends BaseDialogProps<Snippet | string, Snippet | string> {
    class?: string;
    id?: string;
    onhide?: () => void;
    children?: Snippet;
}
declare const Dialog: import("svelte").Component<Props, {}, "visible">;
type Dialog = ReturnType<typeof Dialog>;
export default Dialog;
