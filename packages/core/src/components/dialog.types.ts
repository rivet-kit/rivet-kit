export interface BaseDialogProps<
  THeader = string | number | boolean | null | undefined,
  TFooter = string | number | boolean | null | undefined,
> {
  visible?: boolean;
  header?: string | THeader;
  footer?: string | TFooter;
  modal?: boolean;
  closable?: boolean;
  dismissableMask?: boolean;
  closeOnEscape?: boolean;
  blockScroll?: boolean;
  portal?: boolean;
  teleport?: boolean;
}
