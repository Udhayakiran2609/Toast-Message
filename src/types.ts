export type ToastType = 'success' | 'error' | 'warning' | 'info';

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface CSSProperties {
  [key: string]: string | number | undefined;
}

export interface ToastOptions {
  type?: ToastType;
  duration?: number; // Duration in milliseconds (0 = never auto-dismiss)
  position?: ToastPosition;
  dismissible?: boolean;
  onClose?: () => void;
  className?: string;
  style?: CSSProperties;
  color?: string; // Custom background color (overrides default type color)
  textColor?: string; // Custom text color
}

export interface Toast extends ToastOptions {
  id: string;
  message: string;
  visible: boolean;
}

