import { Toast, ToastOptions, ToastPosition, ToastType } from './types';

class ToastManager {
  private toasts: Toast[] = [];
  private container: HTMLElement | null = null;
  private listeners: Set<(toasts: Toast[]) => void> = new Set();

  constructor() {
    this.initContainer();
  }

  private initContainer() {
    if (typeof document === 'undefined') return;

    // Create container if it doesn't exist
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    this.container = container;
  }

  // Default colors for each toast type
  private defaultColors: Record<ToastType, { bg: string; text: string }> = {
    success: { bg: '#10b981', text: '#fff' },
    error: { bg: '#ef4444', text: '#fff' },
    warning: { bg: '#f59e0b', text: '#fff' },
    info: { bg: '#3b82f6', text: '#fff' },
  };

  private createToast(message: string, options: ToastOptions = {}): Toast {
    return {
      id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      message,
      type: options.type || 'info',
      duration: options.duration ?? 3000,
      position: options.position || 'top-right',
      dismissible: options.dismissible !== false,
      visible: true,
      onClose: options.onClose,
      className: options.className,
      style: options.style,
      color: options.color,
      textColor: options.textColor,
    };
  }

  private renderToast(toast: Toast) {
    if (!this.container) return;

    const toastElement = document.createElement('div');
    toastElement.className = `toast toast-${toast.type} ${toast.className || ''}`;
    toastElement.setAttribute('data-toast-id', toast.id);
    toastElement.setAttribute('data-position', toast.position || 'top-right');

    // Apply custom colors or default colors
    const toastType: ToastType = toast.type || 'info';
    const defaultColor = this.defaultColors[toastType];
    const bgColor = toast.color || defaultColor.bg;
    const textColor = toast.textColor || defaultColor.text;

    toastElement.style.backgroundColor = bgColor;
    toastElement.style.color = textColor;

    // Apply custom styles (may override colors)
    if (toast.style) {
      Object.assign(toastElement.style, toast.style);
    }

    const messageElement = document.createElement('div');
    messageElement.className = 'toast-message';
    messageElement.textContent = toast.message;

    toastElement.appendChild(messageElement);

    if (toast.dismissible) {
      const closeButton = document.createElement('button');
      closeButton.className = 'toast-close';
      closeButton.innerHTML = '×';
      closeButton.setAttribute('aria-label', 'Close');
      closeButton.onclick = () => this.remove(toast.id);
      // Make close button text color match text color with some opacity
      closeButton.style.color = textColor;
      closeButton.style.opacity = '0.8';
      toastElement.appendChild(closeButton);
    }

    // Add to container
    const positionContainer = this.getPositionContainer(toast.position || 'top-right');
    positionContainer.appendChild(toastElement);

    // Trigger animation
    requestAnimationFrame(() => {
      toastElement.classList.add('toast-enter');
    });

    // Auto remove with hover pause functionality
    if (toast.duration && toast.duration > 0) {
      let remainingTime = toast.duration;
      let timeoutId: NodeJS.Timeout | null = null;
      let startTime = Date.now();
      let isPaused = false;

      const removeToast = () => {
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        this.remove(toast.id);
      };

      const startTimer = () => {
        if (timeoutId) clearTimeout(timeoutId);
        if (remainingTime > 0) {
          timeoutId = setTimeout(removeToast, remainingTime);
        }
      };

      // Pause on hover
      toastElement.addEventListener('mouseenter', () => {
        if (timeoutId && !isPaused) {
          const elapsed = Date.now() - startTime;
          remainingTime -= elapsed;
          clearTimeout(timeoutId);
          timeoutId = null;
          isPaused = true;
        }
      });

      // Resume on mouse leave
      toastElement.addEventListener('mouseleave', () => {
        if (isPaused && remainingTime > 0) {
          startTime = Date.now();
          isPaused = false;
          startTimer();
        }
      });

      // Start the timer
      startTimer();
    }
  }

  private getPositionContainer(position: ToastPosition): HTMLElement {
    if (!this.container) {
      this.initContainer();
      if (!this.container) throw new Error('Container not initialized');
    }

    let positionContainer = this.container.querySelector(
      `.toast-position-${position}`
    ) as HTMLElement;

    if (!positionContainer) {
      positionContainer = document.createElement('div');
      positionContainer.className = `toast-position toast-position-${position}`;
      this.container.appendChild(positionContainer);
    }

    return positionContainer;
  }

  show(message: string, options: ToastOptions = {}): string {
    const toast = this.createToast(message, options);
    this.toasts.push(toast);
    this.renderToast(toast);
    this.notifyListeners();
    return toast.id;
  }

  success(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.show(message, { ...options, type: 'success' });
  }

  error(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.show(message, { ...options, type: 'error' });
  }

  warning(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.show(message, { ...options, type: 'warning' });
  }

  info(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.show(message, { ...options, type: 'info' });
  }

  remove(id: string) {
    const toast = this.toasts.find((t) => t.id === id);
    if (!toast) return;

    const toastElement = document.querySelector(`[data-toast-id="${id}"]`);
    if (toastElement) {
      toastElement.classList.add('toast-exit');
      setTimeout(() => {
        toastElement.remove();
      }, 300);
    }

    this.toasts = this.toasts.filter((t) => t.id !== id);
    if (toast.onClose) {
      toast.onClose();
    }
    this.notifyListeners();
  }

  clear() {
    this.toasts.forEach((toast) => this.remove(toast.id));
  }

  subscribe(listener: (toasts: Toast[]) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener([...this.toasts]));
  }

  getToasts(): Toast[] {
    return [...this.toasts];
  }
}

export const toastManager = new ToastManager();

