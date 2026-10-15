import type { BaseStatsCardProps } from "@rivet-kit/core";
import type { Snippet } from "svelte";
interface Props {
    label: string;
    value: string | number;
    icon?: string;
    helpText?: string;
    color?: BaseStatsCardProps["color"];
    highlight?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
}
declare const StatsCard: import("svelte").Component<Props, {}, "">;
type StatsCard = ReturnType<typeof StatsCard>;
export default StatsCard;
