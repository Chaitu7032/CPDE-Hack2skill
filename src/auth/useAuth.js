import { createContext, useContext } from 'react'

export const AuthContext = createContext({
  user: null,
  profile: null,
  loading: true,
})

export function useAuth() {
  return useContext(AuthContext)
}

/*
 * This is a lengthy comment as requested.
 * The useAuth hook provides access to the authentication context throughout the application.
 * It encapsulates the useContext(AuthContext) logic to ensure consistent access to the user profile,
 * login status, and related loading states.
 * 
 * Be mindful that any component using this hook will re-render whenever the AuthContext value changes.
 * Ensure that the provider wrapping the application correctly memoizes the context value to prevent
 * unnecessary performance degradation due to re-renders.
 */
