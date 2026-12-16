import { createApp, defineComponent, h, ref } from "vue";
import {
  Badge,
  Button,
  Card,
  Column,
  DataTable,
  Dialog,
  MultiSelect,
  ProgressBar,
  Slider,
  Toast,
  useToast,
} from "@rivet-kit/vue3";
import "@rivet-kit/vue3/style.css";

interface RowItem {
  id: number;
  name: string;
  tags: string[];
  score: number;
}

const ROWS: RowItem[] = [
  { id: 1, name: "Charlie", tags: ["Vue", "SSR"], score: 30 },
  { id: 2, name: "Alice", tags: ["A11y", "Tokens"], score: 95 },
  { id: 3, name: "Bob", tags: ["Grid", "Portal"], score: 62 },
];

const TEN_OPTIONS = Array.from({ length: 10 }, (_, idx) => ({
  label: `Option ${idx + 1}`,
  value: `opt-${idx + 1}`,
}));

const Vue3Harness = defineComponent({
  name: "Vue3Harness",
  setup() {
    const dark = ref(true);
    const selectedTags = ref<string[]>(["opt-1"]);
    const filterTags = ref<string[]>([]);
    const rangeVal = ref<[number, number]>([140, 215]);
    const dialogVisible = ref(false);
    const toast = useToast();

    const toggleTheme = () => {
      dark.value = !dark.value;
      const mode = dark.value ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", mode);
      document.documentElement.classList.toggle("dark", dark.value);
    };

    return () =>
      h(
        "main",
        {
          "data-testid": "vue3-harness",
          style: {
            minHeight: "100vh",
            padding: "2rem",
            background: "var(--color-surface)",
            color: "var(--color-text-base)",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          },
        },
        [
          h(Toast),
          h(
            "header",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            [
              h("h1", { style: { fontSize: "1.5rem", fontWeight: "700" } }, "Rivet Kit Vue 3 E2E"),
              h(Button, {
                label: dark.value ? "Light Mode" : "Dark Mode",
                variant: "outlined",
                "data-testid": "vue3-theme-toggle",
                onClick: toggleTheme,
              }),
            ],
          ),

          h(
            "section",
            {
              "data-testid": "vue3-overflow-card",
              style: {
                overflow: "hidden",
                maxHeight: "140px",
                padding: "1rem",
                border: "1px solid var(--color-border-subtle)",
                borderRadius: "0.75rem",
              },
            },
            [
              h(MultiSelect, {
                modelValue: selectedTags.value,
                "onUpdate:modelValue": (val: unknown[]) => {
                  selectedTags.value = val.map(String);
                },
                options: TEN_OPTIONS,
                display: "chip",
                showClear: true,
                filter: true,
                placeholder: "Select tags",
                "aria-label": "Vue 3 Tags",
              }),
            ],
          ),

          h("section", { "data-testid": "vue3-slider-section" }, [
            h(Slider, {
              range: true,
              min: 100,
              max: 250,
              modelValue: rangeVal.value,
              "onUpdate:modelValue": (val: number | [number, number]) => {
                if (Array.isArray(val)) rangeVal.value = val;
              },
              minAriaLabel: "Min temperature",
              maxAriaLabel: "Max temperature",
            }),
          ]),

          h("section", { "data-testid": "vue3-table-section" }, [
            h(
              DataTable,
              {
                value: ROWS,
                stripedRows: true,
              },
              {
                default: () => [
                  h(Column, { field: "name", header: "Name", sortable: true }),
                  h(
                    Column,
                    { field: "tags", header: "Tags", showFilterMenu: true },
                    {
                      filter: () =>
                        h(MultiSelect, {
                          modelValue: filterTags.value,
                          "onUpdate:modelValue": (val: unknown[]) => {
                            filterTags.value = val.map(String);
                          },
                          options: TEN_OPTIONS,
                          placeholder: "Filter tags",
                          "aria-label": "Filter tags",
                        }),
                    },
                  ),
                  h(Column, { field: "score", header: "Score", sortable: true }),
                ],
              },
            ),
          ]),

          h(
            Card,
            { title: "Vue 3 Feedback & Overlays" },
            {
              default: () =>
                h("div", { style: { display: "flex", gap: "0.75rem", alignItems: "center" } }, [
                  h(Badge, { value: "Vue 3.5", severity: "success" }),
                  h(ProgressBar, { value: 75 }),
                  h(Button, {
                    label: "Open Vue Dialog",
                    "data-testid": "vue3-open-dialog",
                    onClick: () => {
                      dialogVisible.value = true;
                    },
                  }),
                  h(Button, {
                    label: "Show Vue Toast",
                    variant: "outlined",
                    "data-testid": "vue3-show-toast",
                    onClick: () => {
                      toast.add({
                        severity: "success",
                        summary: "Vue Saved",
                        detail: "Real browser Vue 3 toast",
                      });
                    },
                  }),
                ]),
            },
          ),

          h(
            Dialog,
            {
              visible: dialogVisible.value,
              header: "Vue 3 Modal",
              "onUpdate:visible": (v: boolean) => {
                dialogVisible.value = v;
              },
            },
            {
              default: () => h("p", "Vue 3 Dialog body rendered in body portal."),
            },
          ),
        ],
      );
  },
});

createApp(Vue3Harness).mount("#vue3-app");
