import { useState } from 'react'
import Navbar from '../components/Navbar'
import { PlusCircle, ArrowUpRight, ArrowDownLeft, Wallet as WalletIcon, Gift, CreditCard } from 'lucide-react'

const TRANSACTIONS = [
    { id: 1, type: 'credit', label: 'Meal Skipped – Refund', amount: +8.50, date: 'Mar 5, 2026', icon: '↩️' },
    { id: 2, type: 'debit', label: 'Weekly Plan – Standard', amount: -60.00, date: 'Mar 1, 2026', icon: '🍽️' },
    { id: 3, type: 'credit', label: 'Referral Bonus – Aisha K.', amount: +10.00, date: 'Feb 28, 2026', icon: '🎁' },
    { id: 4, type: 'debit', label: 'Weekly Plan – Standard', amount: -60.00, date: 'Feb 22, 2026', icon: '🍽️' },
    { id: 5, type: 'credit', label: 'Top-up via Stripe', amount: +50.00, date: 'Feb 20, 2026', icon: '💳' },
    { id: 6, type: 'credit', label: 'Welcome Bonus', amount: +15.00, date: 'Feb 15, 2026', icon: '🌿' },
]

const TOP_UP_AMOUNTS = [10, 25, 50, 100]

export default function Wallet() {
    const [balance] = useState(12.50)
    const [showTopUp, setShowTopUp] = useState(false)
    const [selectedAmount, setSelectedAmount] = useState(null)
    const [customAmount, setCustomAmount] = useState('')
    const [topUpDone, setTopUpDone] = useState(false)

    return (
        <div style={{ background: '#FFFDF5', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ maxWidth: 900, margin: '0 auto', padding: '36px 24px' }}>

                <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1A1A2E', marginBottom: 8 }}>My Wallet</h1>
                <p style={{ fontSize: 16, color: '#3D405B', marginBottom: 36 }}>Wallet credit is used first before charging your card.</p>

                {/* Balance card */}
                <div style={{
                    background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #40916C 100%)',
                    borderRadius: 28, padding: '48px 40px', color: '#fff', marginBottom: 28,
                    boxShadow: '0 12px 40px rgba(45,106,79,0.3)', position: 'relative', overflow: 'hidden',
                }}>
                    <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
                    <div style={{ position: 'absolute', bottom: -60, left: 60, width: 150, height: 150, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                            <WalletIcon size={22} color="#A8D5B5" />
                            <span style={{ fontSize: 15, color: '#A8D5B5', fontWeight: 600 }}>Available Balance</span>
                        </div>
                        <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: '-2px', marginBottom: 24 }}>
                            ${balance.toFixed(2)}
                        </div>
                        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                            {[
                                { icon: <CreditCard size={14} />, label: 'Next auto-deduct', val: 'Mar 13, 2026' },
                                { icon: <Gift size={14} />, label: 'Referrals earned', val: '$25.00' },
                            ].map(s => (
                                <div key={s.label} style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: '10px 18px', backdropFilter: 'blur(4px)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2, color: '#A8D5B5', fontSize: 12 }}>{s.icon} {s.label}</div>
                                    <div style={{ fontWeight: 700, fontSize: 15 }}>{s.val}</div>
                                </div>
                            ))}
                            <button onClick={() => setShowTopUp(s => !s)} style={{
                                background: '#F4A261', border: 'none', borderRadius: 20, padding: '12px 24px',
                                color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 18px rgba(244,162,97,0.5)',
                                transition: 'transform 0.2s', marginLeft: 'auto',
                            }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <PlusCircle size={18} /> Top Up
                            </button>
                        </div>
                    </div>
                </div>

                {/* Top up panel */}
                {showTopUp && (
                    <div style={{ background: '#fff', borderRadius: 24, padding: '28px', marginBottom: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #f0ede6' }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Add funds to wallet</h3>
                        {!topUpDone ? (
                            <>
                                <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                                    {TOP_UP_AMOUNTS.map(a => (
                                        <button key={a} onClick={() => { setSelectedAmount(a); setCustomAmount('') }} style={{
                                            background: selectedAmount === a ? '#2D6A4F' : '#f0ede6',
                                            color: selectedAmount === a ? '#fff' : '#1A1A2E',
                                            border: 'none', borderRadius: 16, padding: '12px 24px', cursor: 'pointer',
                                            fontWeight: 700, fontSize: 16, transition: 'all 0.2s',
                                        }}>
                                            ${a}
                                        </button>
                                    ))}
                                    <div style={{ display: 'flex', alignItems: 'center', background: '#f0ede6', borderRadius: 16, padding: '0 16px', gap: 4 }}>
                                        <span style={{ fontWeight: 700, color: '#3D405B' }}>$</span>
                                        <input
                                            type="number" placeholder="Custom" value={customAmount}
                                            onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null) }}
                                            style={{ border: 'none', background: 'transparent', outline: 'none', width: 80, fontWeight: 700, fontSize: 16, color: '#1A1A2E', padding: '12px 0' }}
                                        />
                                    </div>
                                </div>
                                <button
                                    onClick={() => (selectedAmount || customAmount) && setTopUpDone(true)}
                                    style={{
                                        background: '#F4A261', color: '#fff', border: 'none', borderRadius: 16, padding: '14px 32px',
                                        fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                                        opacity: (selectedAmount || customAmount) ? 1 : 0.5, transition: 'opacity 0.2s',
                                    }}
                                >
                                    <CreditCard size={16} /> Pay with Stripe
                                </button>
                            </>
                        ) : (
                            <div style={{ background: '#E8F5EE', borderRadius: 18, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                                <span style={{ fontSize: 30 }}>🎉</span>
                                <div>
                                    <p style={{ fontWeight: 700, color: '#2D6A4F', fontSize: 16 }}>Top-up successful!</p>
                                    <p style={{ fontSize: 14, color: '#3D405B', marginTop: 2 }}>${selectedAmount || customAmount} added to your wallet.</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Referral banner */}
                <div style={{ background: 'linear-gradient(135deg, #FFF3E8, #FFFDF5)', border: '2px solid #F4A261', borderRadius: 20, padding: '20px 24px', marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                        <span style={{ fontSize: 36 }}>🎁</span>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: 16, color: '#1A1A2E' }}>Refer a friend, earn $10</div>
                            <div style={{ fontSize: 13, color: '#3D405B', marginTop: 2 }}>Your friend gets $5 too. Share your link below.</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <div style={{ background: '#fff', border: '2px solid #F4A261', borderRadius: 12, padding: '10px 16px', fontFamily: 'monospace', fontWeight: 700, color: '#F4A261', fontSize: 14 }}>
                            NUTRI-USR782
                        </div>
                        <button onClick={() => navigator.clipboard?.writeText('NUTRI-USR782')} style={{ background: '#F4A261', border: 'none', borderRadius: 12, padding: '10px 16px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                            Copy
                        </button>
                    </div>
                </div>

                {/* Transaction history */}
                <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Transaction History</h3>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {TRANSACTIONS.map((t, i) => (
                            <div key={t.id} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '16px 0', borderBottom: i < TRANSACTIONS.length - 1 ? '1px solid #f0ede6' : 'none',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{
                                        width: 44, height: 44, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        background: t.type === 'credit' ? '#E8F5EE' : '#FFF3E8', fontSize: 20,
                                    }}>
                                        {t.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: 15, color: '#1A1A2E' }}>{t.label}</div>
                                        <div style={{ fontSize: 13, color: '#3D405B', marginTop: 2 }}>{t.date}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    {t.type === 'credit' ? <ArrowDownLeft size={16} color="#2D6A4F" /> : <ArrowUpRight size={16} color="#E76F51" />}
                                    <span style={{ fontWeight: 800, fontSize: 17, color: t.type === 'credit' ? '#2D6A4F' : '#E76F51' }}>
                                        {t.type === 'credit' ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
