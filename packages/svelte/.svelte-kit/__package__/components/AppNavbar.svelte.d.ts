import type { Snippet } from "svelte";
interface Props {
    brandName?: string;
    logoSrc?: string;
    class?: string;
    brand?: Snippet;
    links?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
}
declare const AppNavbar: import("svelte").Component<Props, {}, "">;
type AppNavbar = ReturnType<typeof AppNavbar>;
export default AppNavbar;
