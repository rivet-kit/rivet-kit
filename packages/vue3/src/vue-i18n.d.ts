declare module 'vue' {
  interface ComponentCustomProperties {
    $t: (key: string, ...args: unknown[]) => string
    $te: (key: string, locale?: string | string[]) => boolean
    $tc: (key: string, plural?: number | string, ...args: unknown[]) => string
  }
}

export {}
