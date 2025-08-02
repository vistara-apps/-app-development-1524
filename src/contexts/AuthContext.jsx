import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check
    const savedUser = localStorage.getItem('salesai_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login
    const user = {
      id: 1,
      name: 'John Doe',
      email,
      role: 'user',
      permissions: ['read', 'write']
    }
    setUser(user)
    localStorage.setItem('salesai_user', JSON.stringify(user))
    return user
  }

  const signup = async (name, email, password) => {
    // Simulate signup
    const user = {
      id: Date.now(),
      name,
      email,
      role: 'user',
      permissions: ['read', 'write']
    }
    setUser(user)
    localStorage.setItem('salesai_user', JSON.stringify(user))
    return user
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('salesai_user')
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}