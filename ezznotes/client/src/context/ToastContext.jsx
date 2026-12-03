import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
const Ctx = createContext();
export const useToast = () => useContext(Ctx);
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);
  return (
    <Ctx.Provider value={toast}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2" role="status">
        {toasts.map((t) => (
          <div key={t.id} className="card flex items-center gap-2 border-l-4 px-4 py-3 text-sm font-medium"
            style={{ borderColor: t.type === 'error' ? '#EF4444' : '#4776E6' }}>
            {t.type === 'error' ? <AlertCircle size={16} className="text-red-500" /> : <CheckCircle2 size={16} className="text-accent" />}
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
