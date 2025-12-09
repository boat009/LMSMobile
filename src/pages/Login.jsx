import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import { Lock, User } from 'lucide-react'
import { api } from '../services/api'

const Login = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({ username: '', password: '' })
    const [error, setError] = useState('')

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.username || !formData.password) {
            setError('Please enter both username and password')
            return
        }

        setLoading(true)
        try {
            await api.login(formData.username, formData.password)
            navigate('/loan-create')
        } catch (err) {
            setError('Login failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container" style={{ justifyContent: 'center' }}>
            <div className="flex-col gap-4">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 className="h1">Welcome Back</h1>
                    <p className="text-muted">Sign in to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="flex-col gap-4">
                    <Input
                        id="username"
                        type="text"
                        label="Username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter your username"
                    />
                    <Input
                        id="password"
                        type="password"
                        label="Password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                    />

                    {error && <p style={{ color: 'red', fontSize: '0.875rem' }}>{error}</p>}

                    <div className="mt-4">
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Logging in...' : 'Login'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login
