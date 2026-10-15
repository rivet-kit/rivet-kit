import type { BaseAvatarProps } from "@rivet-kit/core";
import type { Snippet } from "svelte";
interface Props extends BaseAvatarProps {
    class?: string;
    id?: string;
    children?: Snippet;
}
declare const Avatar: import("svelte").Component<Props, {}, "">;
type Avatar = ReturnType<typeof Avatar>;
export default Avatar;
