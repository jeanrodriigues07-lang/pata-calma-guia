import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

type Ctx = { showToast: (msg: string) => void };
const ToastContext = createContext<Ctx>({ showToast: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const showToast = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(null), 3200);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {msg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[96px] left-1/2 z-[60] w-max max-w-[92vw] -translate-x-1/2 animate-toast-in rounded-full bg-ink/90 px-4 py-2 text-center font-body text-[13px] text-white shadow-lg"
        >
          {msg}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
