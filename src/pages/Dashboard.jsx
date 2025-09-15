import React, { useEffect, useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { motion } from 'framer-motion'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts'
import { AuthContext } from '../context/AuthContext'

export default function Dashboard() {
    const { logout, tenantId } = useContext(AuthContext)
    const navigate = useNavigate()

    const [metrics, setMetrics] = useState({ totalCustomers: 0, totalRevenue: 0 })
    const [ordersByDate, setOrdersByDate] = useState([])
    const [topCustomers, setTopCustomers] = useState([])
    const [customers, setCustomers] = useState([])
    const [products, setProducts] = useState([])

    // forms
    const [customerName, setCustomerName] = useState('')
    const [customerEmail, setCustomerEmail] = useState('')
    const [productTitle, setProductTitle] = useState('')
    const [productPrice, setProductPrice] = useState('')
    const [orderCustomerId, setOrderCustomerId] = useState('')
    const [orderTotal, setOrderTotal] = useState('')

    // load dashboard data
    const loadDashboard = async () => {
        try {
            // metrics
            const res = await api.get(`/api/dashboard/metrics?tenantId=${tenantId}`)
            setMetrics(res.data)

            // orders by date
            const res2 = await api.get(`/api/dashboard/ordersByDate?tenantId=${tenantId}`)
            const data = Object.entries(res2.data).map(([date, value]) => ({
                date,
                value,
            }))
            setOrdersByDate(data)

            // top customers
            const res3 = await api.get(`/api/dashboard/topCustomers?tenantId=${tenantId}`)
            setTopCustomers(res3.data)

            // all customers
            const res4 = await api.get(`/api/ingest/customers?tenantId=${tenantId}`)
            setCustomers(res4.data)

            // all products
            const res5 = await api.get(`/api/ingest/products?tenantId=${tenantId}`)
            setProducts(res5.data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        if (tenantId) loadDashboard()
    }, [tenantId])

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const goHome = () => navigate('/')

    // add new customer
    const addCustomer = async (e) => {
        e.preventDefault()
        try {
            await api.post(`/api/ingest/customers?tenantId=${tenantId}`, {
                name: customerName,
                email: customerEmail,
            })
            setCustomerName('')
            setCustomerEmail('')
            loadDashboard()
        } catch (err) {
            console.error(err)
        }
    }

    // add new product
    const addProduct = async (e) => {
        e.preventDefault()
        try {
            await api.post(`/api/ingest/products?tenantId=${tenantId}`, {
                title: productTitle,
                price: productPrice,
            })
            setProductTitle('')
            setProductPrice('')
            loadDashboard()
        } catch (err) {
            console.error(err)
        }
    }

    // add new order
    const addOrder = async (e) => {
        e.preventDefault()
        try {
            await api.post(
                `/api/ingest/orders?tenantId=${tenantId}&customerId=${orderCustomerId}`,
                {
                    totalPrice: orderTotal,
                }
            )
            setOrderCustomerId('')
            setOrderTotal('')
            loadDashboard()
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <div className="space-x-2">
                        <button
                            onClick={goHome}
                            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 transition"
                        >
                            Home
                        </button>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Metrics */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <motion.div
                        className="p-6 rounded-xl bg-white/5"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        Total Customers:
                        <div className="text-3xl">{metrics.totalCustomers}</div>
                    </motion.div>

                    <motion.div
                        className="p-6 rounded-xl bg-white/5"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        Total Revenue:
                        <div className="text-3xl">${metrics.totalRevenue}</div>
                    </motion.div>

                    <motion.div
                        className="p-6 rounded-xl bg-white/5"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        Actions:
                        <p className="text-sm mb-2">Quick Add:</p>
                        {/* Add Customer */}
                        <form onSubmit={addCustomer} className="space-y-2">
                            <input
                                className="w-full p-1 rounded bg-white/10 text-white text-sm"
                                placeholder="Customer Name"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                            />
                            <input
                                className="w-full p-1 rounded bg-white/10 text-white text-sm"
                                placeholder="Customer Email"
                                value={customerEmail}
                                onChange={(e) => setCustomerEmail(e.target.value)}
                            />
                            <button className="w-full bg-indigo-600 py-1 rounded text-sm hover:bg-indigo-700">
                                Add Customer
                            </button>
                        </form>

                        {/* Add Product */}
                        <form onSubmit={addProduct} className="space-y-2 mt-3">
                            <input
                                className="w-full p-1 rounded bg-white/10 text-white text-sm"
                                placeholder="Product Title"
                                value={productTitle}
                                onChange={(e) => setProductTitle(e.target.value)}
                            />
                            <input
                                className="w-full p-1 rounded bg-white/10 text-white text-sm"
                                placeholder="Price"
                                value={productPrice}
                                onChange={(e) => setProductPrice(e.target.value)}
                            />
                            <button className="w-full bg-green-600 py-1 rounded text-sm hover:bg-green-700">
                                Add Product
                            </button>
                        </form>

                        {/* Add Order */}
                        <form onSubmit={addOrder} className="space-y-2 mt-3">
                            <input
                                className="w-full p-1 rounded bg-white/10 text-white text-sm"
                                placeholder="Customer ID for Order"
                                value={orderCustomerId}
                                onChange={(e) => setOrderCustomerId(e.target.value)}
                            />
                            <input
                                className="w-full p-1 rounded bg-white/10 text-white text-sm"
                                placeholder="Total Price"
                                value={orderTotal}
                                onChange={(e) => setOrderTotal(e.target.value)}
                            />
                            <button className="w-full bg-purple-600 py-1 rounded text-sm hover:bg-purple-700">
                                Add Order
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Chart */}
                <div className="bg-white/5 rounded-xl p-6 mb-6">
                    <h3 className="mb-4 text-xl font-semibold">Orders by date</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <LineChart data={ordersByDate}>
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#8884d8"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Customers */}
                <div className="bg-white/5 rounded-xl p-6 mt-6">
                    <h3 className="mb-4 text-xl font-semibold">Customers</h3>
                    <table className="min-w-full text-left text-white">
                        <thead className="border-b border-white/10">
                            <tr>
                                <th className="py-2 px-4">ID</th>
                                <th className="py-2 px-4">Name</th>
                                <th className="py-2 px-4">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map((c) => (
                                <tr
                                    key={c.id}
                                    className="border-b border-white/5 hover:bg-white/10"
                                >
                                    <td className="py-2 px-4">{c.id}</td>
                                    <td className="py-2 px-4">{c.name}</td>
                                    <td className="py-2 px-4">{c.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Products */}
                <div className="bg-white/5 rounded-xl p-6 mt-6">
                    <h3 className="mb-4 text-xl font-semibold">Products</h3>
                    <table className="min-w-full text-left text-white">
                        <thead className="border-b border-white/10">
                            <tr>
                                <th className="py-2 px-4">ID</th>
                                <th className="py-2 px-4">Title</th>
                                <th className="py-2 px-4">Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => (
                                <tr
                                    key={p.id}
                                    className="border-b border-white/5 hover:bg-white/10"
                                >
                                    <td className="py-2 px-4">{p.id}</td>
                                    <td className="py-2 px-4">{p.title}</td>
                                    <td className="py-2 px-4">${p.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Top customers */}
                <div className="bg-white/5 rounded-xl p-6 mt-6">
                    <h3 className="mb-4 text-xl font-semibold">Top Customers</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-white">
                            <thead className="border-b border-white/10">
                                <tr>
                                    <th className="py-2 px-4">Name</th>
                                    <th className="py-2 px-4">Email</th>
                                    <th className="py-2 px-4">Orders</th>
                                    <th className="py-2 px-4">Total Spend</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topCustomers.length > 0 ? (
                                    topCustomers.map((c, idx) => (
                                        <tr
                                            key={idx}
                                            className="border-b border-white/5 hover:bg-white/10"
                                        >
                                            <td className="py-2 px-4">{c.name}</td>
                                            <td className="py-2 px-4">{c.email}</td>
                                            <td className="py-2 px-4">{c.totalOrders}</td>
                                            <td className="py-2 px-4">${c.totalSpend}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-4 text-white/70">
                                            No data yet
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
