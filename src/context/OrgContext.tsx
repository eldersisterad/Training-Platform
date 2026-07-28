import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'

interface OrgContextType {
  orgCode: string
}

const OrgContext = createContext<OrgContextType | null>(null)

export function OrgProvider({ orgCode, children }: { orgCode: string; children: ReactNode }) {
  return (
    <OrgContext.Provider value={{ orgCode }}>
      {children}
    </OrgContext.Provider>
  )
}

export function useOrg() {
  const ctx = useContext(OrgContext)
  if (!ctx) throw new Error('useOrg must be used within OrgProvider')
  return ctx
}
