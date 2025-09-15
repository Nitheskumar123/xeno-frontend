import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Register() {
    const [name, setName] = useState('')
    const [apiKey, setApiKey] = useState('')
    const [apiSecret, setApiSecret] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [err, setErr] = useState('')
    const navigate = useNavigate()

    const submit = async (e) => {
        e.preventDefault()
        try {
            await api.post('/api/tenants/register', {
                name, apiKey, apiSecret, email, password
            })
            navigate('/login') // go to login after register
        } catch (error) {
            setErr(error.response?.data || 'Registration failed')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[url('https://images.pexels.com/photos/1087727/pexels-photo-1087727.jpeg')] bg-cover bg-center">
            <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}
                onSubmit={submit} className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-xl max-w-md w-full text-white">
                <h2 className="text-2xl mb-4">Register Store</h2>
                {err && <div className="bg-red-600/70 p-2 rounded mb-3">{err}</div>}
                <input className="w-full mb-3 p-3 rounded bg-white/10" placeholder="Store Name" value={name} onChange={e => setName(e.target.value)} />
                <input className="w-full mb-3 p-3 rounded bg-white/10" placeholder="API Key" value={apiKey} onChange={e => setApiKey(e.target.value)} />
                <input className="w-full mb-3 p-3 rounded bg-white/10" placeholder="API Secret" value={apiSecret} onChange={e => setApiSecret(e.target.value)} />
                <input className="w-full mb-3 p-3 rounded bg-white/10" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input type="password" className="w-full mb-4 p-3 rounded bg-white/10" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <button className="w-full py-3 rounded bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition">Register</button>
            </motion.form>
        </div>
    )
}
