// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem('token'))
    const [tenantId, setTenantId] = useState(() => localStorage.getItem('tenantId'))
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // sync localStorage changes
        if (token) {
            localStorage.setItem('token', token)
        } else {
            localStorage.removeItem('token')
        }
        if (tenantId) {
            localStorage.setItem('tenantId', tenantId)
        } else {
            localStorage.removeItem('tenantId')
        }
        // after mount we’re done loading
        setLoading(false)
    }, [token, tenantId])

    const login = (newToken, newTenantId) => {
        setToken(newToken)
        setTenantId(newTenantId)
    }

    const logout = () => {
        setToken(null)
        setTenantId(null)
        localStorage.removeItem('token')
        localStorage.removeItem('tenantId')
    }

    return (
        <AuthContext.Provider value={{ token, tenantId, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}
