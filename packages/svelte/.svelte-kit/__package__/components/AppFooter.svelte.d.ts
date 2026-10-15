import type { Snippet } from "svelte";
interface Props {
    copyright?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
}
declare const AppFooter: import("svelte").Component<Props, {}, "">;
type AppFooter = ReturnType<typeof AppFooter>;
export default AppFooter;
