import { inject, shallowRef, type InjectionKey } from 'vue'

import Accordion from './components/Accordion.vue'
import AccordionContent from './components/AccordionContent.vue'
import AccordionHeader from './components/AccordionHeader.vue'
import AccordionPanel from './components/AccordionPanel.vue'
import Avatar from './components/Avatar.vue'
import Button from './components/Button.vue'
import Card from './components/Card.vue'
import Checkbox from './components/Checkbox.vue'
import Column from './components/Column.vue'
import DataTable from './components/DataTable.vue'
import Dialog from './components/Dialog.vue'
import Drawer from './components/Drawer.vue'
import InputNumber from './components/InputNumber.vue'
import InputText from './components/InputText.vue'
import Menu from './components/Menu.vue'
import Message from './components/Message.vue'
import Paginator from './components/Paginator.vue'
import RadioButton from './components/RadioButton.vue'
import Select from './components/Select.vue'
import Slider from './components/Slider.vue'
import Tag from './components/Tag.vue'
import Textarea from './components/Textarea.vue'
import Toast from './components/Toast.vue'
import ToggleSwitch from './components/ToggleSwitch.vue'

export type ToastSeverity = 'success' | 'info' | 'warn' | 'error'

export interface ToastMessage {
  id: number
  severity: ToastSeverity
  summary?: string
  detail?: string
  life?: number
}

const toastKey: InjectionKey<{
  add: (message: Partial<ToastMessage> & { summary?: string; detail?: string }) => void
  clear: () => void
}> = Symbol('herbfull-ui-toast')

export const toastStore = shallowRef<ToastMessage[]>([])

function createToastMessage(message: Partial<ToastMessage> & { summary?: string; detail?: string }): ToastMessage {
  return {
    id: Date.now() + Math.random(),
    severity: message.severity ?? 'info',
    summary: message.summary ?? '',
    detail: message.detail ?? '',
    life: message.life ?? 3000,
  }
}

function createToastApi() {
  const add = (message: Partial<ToastMessage> & { summary?: string; detail?: string }) => {
    const item = createToastMessage(message)
    toastStore.value = [...toastStore.value, item]

    if (item.life && item.life > 0) {
      setTimeout(() => {
        toastStore.value = toastStore.value.filter((entry) => entry.id !== item.id)
      }, item.life)
    }
  }

  const clear = () => {
    toastStore.value = []
  }

  return { add, clear }
}

export function useToast() {
  const injected = inject(toastKey, undefined)

  if (injected) {
    return injected
  }

  return createToastApi()
}

export function installHerbFullUi<
  T extends {
    component: (name: string, component: unknown) => T
    provide: (key: unknown, value: unknown) => T
  },
>(app: T): T {
  // Not useToast(): this runs at app-bootstrap time, before any component's
  // setup() — calling useToast() here would call Vue's inject() outside a
  // component context, which only warns and falls back to this same
  // toastStore-backed implementation anyway, so build it directly instead.
  const toastApi = createToastApi()
  app.provide(toastKey, toastApi)

  app.component('Button', Button)
  app.component('InputText', InputText)
  app.component('InputNumber', InputNumber)
  app.component('Textarea', Textarea)
  app.component('Select', Select)
  app.component('Tag', Tag)
  app.component('Card', Card)
  app.component('Message', Message)
  app.component('Dialog', Dialog)
  app.component('Drawer', Drawer)
  app.component('Slider', Slider)
  app.component('Toast', Toast)
  app.component('Accordion', Accordion)
  app.component('AccordionPanel', AccordionPanel)
  app.component('AccordionHeader', AccordionHeader)
  app.component('AccordionContent', AccordionContent)
  app.component('Avatar', Avatar)
  app.component('Menu', Menu)
  app.component('DataTable', DataTable)
  app.component('Column', Column)
  app.component('Paginator', Paginator)
  app.component('ToggleSwitch', ToggleSwitch)
  app.component('Checkbox', Checkbox)
  app.component('RadioButton', RadioButton)

  return app
}

export {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  Avatar,
  Button,
  Card,
  Checkbox,
  Column,
  DataTable,
  Dialog,
  Drawer,
  InputNumber,
  InputText,
  Menu,
  Message,
  Paginator,
  RadioButton,
  Select,
  Slider,
  Tag,
  Textarea,
  Toast,
  ToggleSwitch,
}
