import { inject, getCurrentInstance, shallowRef, type InjectionKey } from "vue";

import Accordion from "./components/Accordion.vue";
import AccordionContent from "./components/AccordionContent.vue";
import AccordionHeader from "./components/AccordionHeader.vue";
import AccordionPanel from "./components/AccordionPanel.vue";
import Avatar from "./components/Avatar.vue";
import Badge from "./components/Badge.vue";
import Breadcrumb from "./components/Breadcrumb.vue";
import Button from "./components/Button.vue";
import Card from "./components/Card.vue";
import Carousel from "./components/Carousel.vue";
import Checkbox from "./components/Checkbox.vue";
import Chip from "./components/Chip.vue";
import Column from "./components/Column.vue";
import DataTable from "./components/DataTable.vue";
import DataView from "./components/DataView.vue";
import Dialog from "./components/Dialog.vue";
import Divider from "./components/Divider.vue";
import Drawer from "./components/Drawer.vue";
import Fieldset from "./components/Fieldset.vue";
import FloatLabel from "./components/FloatLabel.vue";
import Image from "./components/Image.vue";
import InlineMessage from "./components/InlineMessage.vue";
import InputNumber from "./components/InputNumber.vue";
import InputText from "./components/InputText.vue";
import Knob from "./components/Knob.vue";
import Menu from "./components/Menu.vue";
import Message from "./components/Message.vue";
import MultiSelect from "./components/MultiSelect.vue";
import Paginator from "./components/Paginator.vue";
import Panel from "./components/Panel.vue";
import Password from "./components/Password.vue";
import ProgressBar from "./components/ProgressBar.vue";
import ProgressSpinner from "./components/ProgressSpinner.vue";
import RadioButton from "./components/RadioButton.vue";
import Rating from "./components/Rating.vue";
import Select from "./components/Select.vue";
import Skeleton from "./components/Skeleton.vue";
import Slider from "./components/Slider.vue";
import Steps from "./components/Steps.vue";
import Tab from "./components/Tab.vue";
import TabList from "./components/TabList.vue";
import TabPanel from "./components/TabPanel.vue";
import TabPanels from "./components/TabPanels.vue";
import Tabs from "./components/Tabs.vue";
import Tag from "./components/Tag.vue";
import Textarea from "./components/Textarea.vue";
import Timeline from "./components/Timeline.vue";
import Toast from "./components/Toast.vue";
import ToggleSwitch from "./components/ToggleSwitch.vue";
import Toolbar from "./components/Toolbar.vue";

export type ToastSeverity = "success" | "info" | "warn" | "error";

export interface ToastMessage {
  id: number;
  severity: ToastSeverity;
  summary?: string;
  detail?: string;
  life?: number;
}

export interface ToastApi {
  add: (message: Partial<ToastMessage> & { summary?: string; detail?: string }) => number;
  remove: (id: number) => void;
  pause: (id: number) => void;
  resume: (id: number) => void;
  clear: () => void;
}

const toastKey: InjectionKey<ToastApi> = Symbol("rivet-kit-toast");

export const toastStore = shallowRef<ToastMessage[]>([]);

interface ActiveToastEntry {
  id: number;
  item: ToastMessage;
  startTime: number;
  remainingTime: number;
  timerId: ReturnType<typeof setTimeout> | null;
  isPaused: boolean;
}

const activeToasts = new Map<number, ActiveToastEntry>();

let nextToastId = 1;

function createToastMessage(
  message: Partial<ToastMessage> & { summary?: string; detail?: string },
): ToastMessage {
  return {
    id: nextToastId++,
    severity: message.severity ?? "info",
    summary: message.summary ?? "",
    detail: message.detail ?? "",
    life: message.life ?? 3000,
  };
}

function createToastApi(): ToastApi {
  const remove = (id: number) => {
    const entry = activeToasts.get(id);
    if (entry?.timerId) {
      clearTimeout(entry.timerId);
    }
    activeToasts.delete(id);
    toastStore.value = toastStore.value.filter((entry) => entry.id !== id);
  };

  const add = (message: Partial<ToastMessage> & { summary?: string; detail?: string }) => {
    const item = createToastMessage(message);
    const life = item.life ?? 3000;

    let timerId: ReturnType<typeof setTimeout> | null = null;
    if (life > 0) {
      timerId = setTimeout(() => {
        remove(item.id);
      }, life);
    }

    activeToasts.set(item.id, {
      id: item.id,
      item,
      startTime: Date.now(),
      remainingTime: life,
      timerId,
      isPaused: false,
    });

    toastStore.value = [...toastStore.value, item];
    return item.id;
  };

  const pause = (id: number) => {
    const entry = activeToasts.get(id);
    if (!entry || entry.isPaused || !entry.timerId) return;

    clearTimeout(entry.timerId);
    entry.timerId = null;
    const elapsed = Date.now() - entry.startTime;
    entry.remainingTime = Math.max(0, entry.remainingTime - elapsed);
    entry.isPaused = true;
  };

  const resume = (id: number) => {
    const entry = activeToasts.get(id);
    if (!entry || !entry.isPaused) return;

    if (entry.remainingTime > 0) {
      entry.startTime = Date.now();
      entry.isPaused = false;
      entry.timerId = setTimeout(() => {
        remove(id);
      }, entry.remainingTime);
    } else {
      remove(id);
    }
  };

  const clear = () => {
    for (const entry of activeToasts.values()) {
      if (entry.timerId) clearTimeout(entry.timerId);
    }
    activeToasts.clear();
    toastStore.value = [];
  };

  return { add, remove, pause, resume, clear };
}

const defaultToastApi = createToastApi();

export function useToast(): ToastApi {
  if (getCurrentInstance()) {
    const injected = inject(toastKey, undefined);
    if (injected) {
      return injected;
    }
  }

  return defaultToastApi;
}

export function installRivetKit<
  T extends {
    component: (name: string, component: unknown) => T;
    provide: (key: unknown, value: unknown) => T;
  },
>(app: T): T {
  const toastApi = createToastApi();
  app.provide(toastKey, toastApi);

  app.component("Accordion", Accordion);
  app.component("AccordionContent", AccordionContent);
  app.component("AccordionHeader", AccordionHeader);
  app.component("AccordionPanel", AccordionPanel);
  app.component("Avatar", Avatar);
  app.component("Badge", Badge);
  app.component("Breadcrumb", Breadcrumb);
  app.component("Button", Button);
  app.component("Card", Card);
  app.component("Carousel", Carousel);
  app.component("Checkbox", Checkbox);
  app.component("Chip", Chip);
  app.component("Column", Column);
  app.component("DataTable", DataTable);
  app.component("DataView", DataView);
  app.component("Dialog", Dialog);
  app.component("Divider", Divider);
  app.component("Drawer", Drawer);
  app.component("Fieldset", Fieldset);
  app.component("FloatLabel", FloatLabel);
  app.component("Image", Image);
  app.component("InlineMessage", InlineMessage);
  app.component("InputNumber", InputNumber);
  app.component("InputText", InputText);
  app.component("Knob", Knob);
  app.component("Menu", Menu);
  app.component("Message", Message);
  app.component("MultiSelect", MultiSelect);
  app.component("Paginator", Paginator);
  app.component("Panel", Panel);
  app.component("Password", Password);
  app.component("ProgressBar", ProgressBar);
  app.component("ProgressSpinner", ProgressSpinner);
  app.component("RadioButton", RadioButton);
  app.component("Rating", Rating);
  app.component("Select", Select);
  app.component("Skeleton", Skeleton);
  app.component("Slider", Slider);
  app.component("Steps", Steps);
  app.component("Tab", Tab);
  app.component("TabList", TabList);
  app.component("TabPanel", TabPanel);
  app.component("TabPanels", TabPanels);
  app.component("Tabs", Tabs);
  app.component("Tag", Tag);
  app.component("Textarea", Textarea);
  app.component("Timeline", Timeline);
  app.component("Toast", Toast);
  app.component("ToggleSwitch", ToggleSwitch);
  app.component("Toolbar", Toolbar);

  return app;
}

export {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Carousel,
  Checkbox,
  Chip,
  Column,
  DataTable,
  DataView,
  Dialog,
  Divider,
  Drawer,
  Fieldset,
  FloatLabel,
  Image,
  InlineMessage,
  InputNumber,
  InputText,
  Knob,
  Menu,
  Message,
  MultiSelect,
  Paginator,
  Panel,
  Password,
  ProgressBar,
  ProgressSpinner,
  RadioButton,
  Rating,
  Select,
  Skeleton,
  Slider,
  Steps,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
  Textarea,
  Timeline,
  Toast,
  ToggleSwitch,
  Toolbar,
};
