import { type IconName, type IconToken } from "@rivet-kit/core";
interface Props {
    name?: string | IconName;
    token?: IconToken;
    path?: string;
    paths?: string[];
    viewBox?: string;
    size?: number | string;
    decorative?: boolean;
    ariaLabel?: string;
    class?: string;
    [key: string]: unknown;
}
declare const HfIcon: import("svelte").Component<Props, {}, "">;
type HfIcon = ReturnType<typeof HfIcon>;
export default HfIcon;
