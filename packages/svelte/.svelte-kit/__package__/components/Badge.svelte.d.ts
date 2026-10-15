import type { BaseBadgeProps } from "@rivet-kit/core";
import type { Snippet } from "svelte";
interface Props {
    value?: string | number;
    severity?: BaseBadgeProps["severity"];
    size?: BaseBadgeProps["size"];
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
}
declare const Badge: import("svelte").Component<Props, {}, "">;
type Badge = ReturnType<typeof Badge>;
export default Badge;
