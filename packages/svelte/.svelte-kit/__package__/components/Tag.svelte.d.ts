import type { BaseTagProps } from "@rivet-kit/core";
import type { Snippet } from "svelte";
interface Props extends BaseTagProps {
    class?: string;
    id?: string;
    children?: Snippet;
}
declare const Tag: import("svelte").Component<Props, {}, "">;
type Tag = ReturnType<typeof Tag>;
export default Tag;
