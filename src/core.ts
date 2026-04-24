import { toastManager } from './toastManager';
export { toastManager } from './toastManager';
export type { Toast, ToastOptions, ToastType, ToastPosition } from './types';

// Single function for all toast types with full customization
export const toast = {
  // Main function - can be used for all toast types with full customization
  show: (
    message: string,
    options?: import('./types').ToastOptions
  ): string => toastManager.show(message, options),
  
  // Convenience methods (still available for backward compatibility)
  success: (
    message: string,
    options?: Omit<import('./types').ToastOptions, 'type'>
  ): string => toastManager.success(message, options),
  
  error: (
    message: string,
    options?: Omit<import('./types').ToastOptions, 'type'>
  ): string => toastManager.error(message, options),
  
  warning: (
    message: string,
    options?: Omit<import('./types').ToastOptions, 'type'>
  ): string => toastManager.warning(message, options),
  
  info: (
    message: string,
    options?: Omit<import('./types').ToastOptions, 'type'>
  ): string => toastManager.info(message, options),
  
  remove: (id: string) => toastManager.remove(id),
  clear: () => toastManager.clear(),
};

