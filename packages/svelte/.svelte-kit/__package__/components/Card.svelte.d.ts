import type { Snippet } from "svelte";
interface Props {
    title?: string;
    subtitle?: string;
    class?: string;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: unknown;
}
declare const Card: import("svelte").Component<Props, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
