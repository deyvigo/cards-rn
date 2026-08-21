import { createContext, ReactNode, useContext, useMemo, useState } from 'react'

interface CardContextValue {
  id: string
  setId: (id: string) => void
}

const CardContext = createContext<CardContextValue | null>(null)

export const CardContextProvider = ({ children }: { children: ReactNode }) => {
  const [id, setId] = useState<string>('')
  const value = useMemo(() => ({ id, setId }), [id])

  return <CardContext.Provider value={value}>{children}</CardContext.Provider>
}

export const useCardContext = () => {
  const ctx = useContext(CardContext)
  if (!ctx) throw new Error('useCardContext debe usarse dentro de CardContextProvider')
  return ctx
}
