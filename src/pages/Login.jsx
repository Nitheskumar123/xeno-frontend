import React, { useState, useContext } from 'react'
import api from '../api/axios'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/AuthContext'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [err, setErr] = useState('')
    const navigate = useNavigate()
    const { login } = useContext(AuthContext)

    const submit = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post('/api/tenants/login', { email, password })
            // update context + localStorage
            login(res.data.token, res.data.tenantId)
            // small timeout lets context update before ProtectedRoute runs
            setTimeout(() => navigate('/dashboard'), 50)
        } catch (error) {
            setErr(error.response?.data || 'Login failed')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[url('https://images.pexels.com/photos/1087727/pexels-photo-1087727.jpeg')] bg-cover bg-center">
            <motion.form
                initial={{ scale: 0.98, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                onSubmit={submit}
                className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-xl max-w-md w-full text-white"
            >
                <h2 className="text-2xl mb-4">Sign in</h2>
                {err && <div className="bg-red-600/70 p-2 rounded mb-3">{err}</div>}
                <input
                    className="w-full mb-3 p-3 rounded bg-white/10"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    className="w-full mb-4 p-3 rounded bg-white/10"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button className="w-full py-3 rounded bg-gradient-to-r from-green-400 to-blue-500 hover:scale-105 transition">
                    Login
                </button>
                <div className="mt-4 text-center">
                    <Link to="/register" className="underline">
                        Need an account? Register
                    </Link>
                </div>
            </motion.form>
        </div>
    )
}
