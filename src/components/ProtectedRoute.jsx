// src/components/ProtectedRoute.jsx
import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
    const { token, loading } = useContext(AuthContext)

    // while context is still initializing, render nothing
    if (loading) {
        return null
    }

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return children
}
