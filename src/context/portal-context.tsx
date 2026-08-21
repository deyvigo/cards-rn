import { createContext, ReactNode, useCallback, useContext, useState } from 'react'
import { StyleSheet, View } from 'react-native'

interface PortalContextValue {
  mount: (key: string, node: ReactNode) => void
  unmount: (key: string) => void
}

const PortalContext = createContext<PortalContextValue | null>(null)

export const PortalProvider = ({ children }: { children: ReactNode }) => {
  const [portals, setPortals] = useState<Record<string, ReactNode>>({})

  const mount = useCallback((key: string, node: ReactNode) => {
    setPortals(prev => ({ ...prev, [key]: node }))
  }, [])

  const unmount = useCallback((key: string) => {
    setPortals(prev => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }, [])

  return (
    <PortalContext.Provider value={{ mount, unmount }}>
      {children}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        {Object.entries(portals).map(([key, node]) => (
          <View key={key} style={StyleSheet.absoluteFill} pointerEvents="box-none">
            {node}
          </View>
        ))}
      </View>
    </PortalContext.Provider>
  )
}

export const usePortal = () => {
  const ctx = useContext(PortalContext)
  if (!ctx) throw new Error('usePortal debe usarse dentro de PortalProvider')
  return ctx
}
