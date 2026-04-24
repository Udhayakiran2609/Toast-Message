import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { toastManager } from './toastManager';
import { Toast, ToastOptions, ToastType } from './types';

interface ToastContextType {
  toasts: Toast[];
  show: (message: string, options?: ToastOptions) => string;
  success: (message: string, options?: Omit<ToastOptions, 'type'>) => string;
  error: (message: string, options?: Omit<ToastOptions, 'type'>) => string;
  warning: (message: string, options?: Omit<ToastOptions, 'type'>) => string;
  info: (message: string, options?: Omit<ToastOptions, 'type'>) => string;
  remove: (id: string) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const unsubscribe = toastManager.subscribe(setToasts);
    return unsubscribe;
  }, []);

  const contextValue: ToastContextType = {
    toasts,
    show: (message: string, options?: ToastOptions) => toastManager.show(message, options),
    success: (message: string, options?: Omit<ToastOptions, 'type'>) =>
      toastManager.success(message, options),
    error: (message: string, options?: Omit<ToastOptions, 'type'>) =>
      toastManager.error(message, options),
    warning: (message: string, options?: Omit<ToastOptions, 'type'>) =>
      toastManager.warning(message, options),
    info: (message: string, options?: Omit<ToastOptions, 'type'>) =>
      toastManager.info(message, options),
    remove: (id: string) => toastManager.remove(id),
    clear: () => toastManager.clear(),
  };

  return <ToastContext.Provider value={contextValue}>{children}</ToastContext.Provider>;
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Toast component for rendering toasts in React
export const ToastComponent: React.FC<{ toast: Toast }> = ({ toast }) => {
  const { remove } = useToast();

  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        remove(toast.id);
      }, toast.duration);
      return () => clearTimeout(timer);
    }
  }, [toast.id, toast.duration, remove]);

  return (
    <div
      className={`toast toast-${toast.type} ${toast.className || ''}`}
      style={toast.style as React.CSSProperties}
      data-toast-id={toast.id}
    >
      <div className="toast-message">{toast.message}</div>
      {toast.dismissible && (
        <button className="toast-close" onClick={() => remove(toast.id)} aria-label="Close">
          ×
        </button>
      )}
    </div>
  );
};

