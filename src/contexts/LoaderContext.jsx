import { createContext, useContext } from 'react'

const LoaderContext = createContext({ isLoading: true })

export function LoaderProvider({ children, isLoading }) {
  return (
    <LoaderContext.Provider value={{ isLoading }}>
      {children}
    </LoaderContext.Provider>
  )
}

export function useLoader() {
  return useContext(LoaderContext)
}
