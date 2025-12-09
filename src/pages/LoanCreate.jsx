import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import { ChevronLeft, CheckCircle } from 'lucide-react'
import { api } from '../services/api'

const LoanCreate = () => {
    const navigate = useNavigate()
    // Mock user data that might come from login context or API
    const [borrower, setBorrower] = useState({
        firstName: 'Somchai',
        lastName: 'Jai-dee',
        idCard: '1-1000-00000-00-0'
    })

    const [formData, setFormData] = useState({
        amount: '',
        term: '12',
        purpose: ''
    })

    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoading(true)
        try {
            await api.createApplication({ ...formData, borrower })
            setSuccess(true)
        } catch (error) {
            console.error(error)
            alert('Failed to submit application')
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <div className="container" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <h1 className="h1">Application Submitted!</h1>
                <p className="text-muted">Your loan application has been sent to the credit team for verification.</p>
                <div className="mt-8 w-full">
                    <Button onClick={() => setSuccess(false)}>Create Another</Button>
                </div>
            </div>
        )
    }

    return (
        <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                    <ChevronLeft size={24} color="var(--foreground)" />
                </button>
                <h1 className="h2" style={{ marginLeft: '0.5rem' }}>New Application</h1>
            </div>

            <form onSubmit={handleSubmit} className="flex-col gap-4">
                {/* Borrower Section (Read-only or Pre-filled) */}
                <div style={{ padding: '1rem', background: 'var(--background)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                    <h3 className="label" style={{ marginBottom: '0.5rem', opacity: 0.7 }}>Borrower Information</h3>
                    <div className="flex-col gap-2">
                        <Input
                            label="Full Name"
                            id="fullName"
                            value={`${borrower.firstName} ${borrower.lastName}`}
                            disabled
                            style={{ background: '#f1f5f9' }}
                        />
                        <Input
                            label="ID Card"
                            id="idCard"
                            value={borrower.idCard}
                            disabled
                            style={{ background: '#f1f5f9' }}
                        />
                    </div>
                </div>

                {/* Loan Details */}
                <Input
                    label="Loan Amount (THB)"
                    id="amount"
                    type="number"
                    placeholder="e.g. 50000"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                    min="1000"
                />

                <div className="input-group">
                    <label htmlFor="term" className="label">Term (Months)</label>
                    <select
                        id="term"
                        value={formData.term}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            backgroundColor: 'var(--background)',
                            color: 'var(--foreground)',
                            fontFamily: 'inherit'
                        }}
                    >
                        <option value="6">6 Months</option>
                        <option value="12">12 Months</option>
                        <option value="24">24 Months</option>
                        <option value="36">36 Months</option>
                    </select>
                </div>

                <div className="input-group">
                    <label htmlFor="purpose" className="label">Purpose</label>
                    <textarea
                        id="purpose"
                        value={formData.purpose}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Why do you need this loan?"
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            backgroundColor: 'var(--background)',
                            color: 'var(--foreground)',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                    ></textarea>
                </div>

                <div className="mt-4">
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Application'}
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default LoanCreate
