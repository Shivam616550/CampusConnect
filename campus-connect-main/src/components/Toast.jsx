import { createContext, useCallback, useContext, useState } from 'react';

const Ctx = createContext(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }) {
  const [t, setT] = useState(null);
  const show = useCallback((msg) => {
    const id = Date.now();
    setT({ id, msg });
    setTimeout(() => setT((c) => (c && c.id === id ? null : c)), 3200);
  }, []);
  return (
    <Ctx.Provider value={show}>
      {children}
      {t && <div key={t.id} className='toast' role='status'>{t.msg}</div>}
    </Ctx.Provider>
  );
}
