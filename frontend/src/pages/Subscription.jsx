import { useState } from 'react'
import Navbar from '../components/Navbar'
import { Pause, Play, SkipForward, RefreshCw, ChevronDown, Check, Calendar, Clock } from 'lucide-react'

const PLAN_OPTIONS = [
    { id: 'basic', label: 'Basic', price: '$40', meals: '3 meals/day', features: ['Wholesome ingredients', 'Standard packaging', 'Email support'] },
    { id: 'standard', label: 'Standard', price: '$60', meals: '4 meals/day', features: ['Premium ingredients', 'Eco packaging', 'Priority support', 'Snacks included'] },
    { id: 'premium', label: 'Premium', price: '$90', meals: '5 meals/day', features: ['Organic & gourmet', 'Eco packaging', '24/7 support', 'Snacks + dessert', 'Chef specials weekly'] },
]

const SWAP_MEALS = [
    { emoji: '🍛', name: 'Turmeric Chicken Curry', cal: 520, tag: 'High Protein' },
    { emoji: '🐟', name: 'Lemon Herb Salmon', cal: 460, tag: 'Omega Rich' },
    { emoji: '🥘', name: 'Chickpea Stew', cal: 390, tag: 'Vegan' },
    { emoji: '🍝', name: 'Zucchini Pasta', cal: 410, tag: 'Low Carb' },
]

const DELIVERY_SLOTS = ['7:00 AM – 8:00 AM', '11:30 AM – 12:30 PM', '6:30 PM – 7:30 PM']
const DELIVERY_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Subscription() {
    const [paused, setPaused] = useState(false)
    const [currentPlan, setCurrentPlan] = useState('standard')
    const [showSwap, setShowSwap] = useState(false)
    const [selectedSlot, setSelectedSlot] = useState('11:30 AM – 12:30 PM')
    const [selectedDays, setSelectedDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
    const [swapped, setSwapped] = useState(null)

    function toggleDay(day) {
        setSelectedDays(d => d.includes(day) ? d.filter(x => x !== day) : [...d, day])
    }

    return (
        <div style={{ background: '#FFFDF5', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 24px' }}>
                <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1A1A2E', marginBottom: 8 }}>Subscription Management</h1>
                <p style={{ fontSize: 16, color: '#3D405B', marginBottom: 36 }}>Control your plan, delivery schedule, and meals — all in one place.</p>

                {/* Status Banner */}
                <div style={{
                    background: paused ? 'linear-gradient(135deg, #E76F51, #F4A261)' : 'linear-gradient(135deg, #2D6A4F, #40916C)',
                    borderRadius: 24, padding: '28px 32px', color: '#fff', marginBottom: 28,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20,
                }}>
                    <div>
                        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>Subscription Status</div>
                        <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>
                            {paused ? '⏸️ Paused' : '✅ Active — Standard Plan'}
                        </div>
                        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>
                            {paused ? 'Your deliveries are paused. Resume anytime, no charge.' : 'Next billing: March 13, 2026 · $60.00 · 5 days remaining'}
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 12 }}>
                        <button onClick={() => setPaused(p => !p)} style={{
                            background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.4)', color: '#fff',
                            borderRadius: 20, padding: '12px 24px', cursor: 'pointer', fontWeight: 700, fontSize: 15,
                            display: 'flex', alignItems: 'center', gap: 8, backdropFilter: 'blur(4px)',
                            transition: 'background 0.2s',
                        }}>
                            {paused ? <><Play size={16} /> Resume</> : <><Pause size={16} /> Pause Plan</>}
                        </button>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

                    {/* Plan upgrade */}
                    <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Your Plan</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {PLAN_OPTIONS.map(plan => (
                                <button key={plan.id} onClick={() => setCurrentPlan(plan.id)} style={{
                                    background: currentPlan === plan.id ? '#E8F5EE' : '#FFFDF5',
                                    border: currentPlan === plan.id ? '2px solid #2D6A4F' : '2px solid #e8e2d9',
                                    borderRadius: 18, padding: '18px 20px', cursor: 'pointer', textAlign: 'left',
                                    transition: 'all 0.2s',
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                                <span style={{ fontWeight: 700, fontSize: 16, color: '#1A1A2E' }}>{plan.label}</span>
                                                {currentPlan === plan.id && <span style={{ background: '#2D6A4F', color: '#fff', fontSize: 11, padding: '2px 8px', borderRadius: 8, fontWeight: 600 }}>Current</span>}
                                            </div>
                                            <span style={{ fontSize: 13, color: '#3D405B' }}>{plan.meals}</span>
                                        </div>
                                        <div style={{ fontWeight: 800, fontSize: 20, color: currentPlan === plan.id ? '#2D6A4F' : '#F4A261' }}>{plan.price}<span style={{ fontSize: 13, fontWeight: 500, color: '#3D405B' }}>/wk</span></div>
                                    </div>
                                    {currentPlan === plan.id && (
                                        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                                            {plan.features.map(f => (
                                                <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#2D6A4F', fontWeight: 500 }}>
                                                    <Check size={12} /> {f}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Delivery schedule */}
                    <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Delivery Schedule</h2>

                        <div style={{ marginBottom: 24 }}>
                            <p style={{ fontWeight: 600, fontSize: 14, color: '#3D405B', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}><Calendar size={15} /> Delivery Days</p>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                {DELIVERY_DAYS.map(d => (
                                    <button key={d} onClick={() => toggleDay(d)} style={{
                                        background: selectedDays.includes(d) ? '#2D6A4F' : '#f0ede6',
                                        color: selectedDays.includes(d) ? '#fff' : '#3D405B',
                                        border: 'none', borderRadius: 10, padding: '8px 14px',
                                        cursor: 'pointer', fontWeight: 700, fontSize: 13, transition: 'all 0.2s',
                                    }}>{d}</button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <p style={{ fontWeight: 600, fontSize: 14, color: '#3D405B', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}><Clock size={15} /> Delivery Time Window</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {DELIVERY_SLOTS.map(s => (
                                    <button key={s} onClick={() => setSelectedSlot(s)} style={{
                                        background: selectedSlot === s ? '#E8F5EE' : '#FFFDF5',
                                        border: selectedSlot === s ? '2px solid #2D6A4F' : '2px solid #e8e2d9',
                                        borderRadius: 14, padding: '12px 16px', cursor: 'pointer', textAlign: 'left',
                                        fontWeight: 600, fontSize: 14, color: selectedSlot === s ? '#2D6A4F' : '#3D405B',
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.2s',
                                    }}>
                                        {s}
                                        {selectedSlot === s && <Check size={16} color="#2D6A4F" />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p style={{ fontWeight: 600, fontSize: 14, color: '#3D405B', marginBottom: 10 }}>📦 Packaging Preference</p>
                            <div style={{ display: 'flex', gap: 10 }}>
                                {['🌿 Eco-Friendly', '📦 Standard'].map(p => (
                                    <button key={p} style={{ flex: 1, background: p.includes('Eco') ? '#E8F5EE' : '#f0ede6', border: p.includes('Eco') ? '2px solid #2D6A4F' : '2px solid #e8e2d9', borderRadius: 14, padding: '12px', fontWeight: 600, fontSize: 13, cursor: 'pointer', color: p.includes('Eco') ? '#2D6A4F' : '#3D405B' }}>
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Swap today's meal */}
                    <div style={{ gridColumn: '1 / -1', background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>Swap Today's Meal</h2>
                            <button onClick={() => setShowSwap(s => !s)} style={{
                                background: '#FFF3E8', border: '2px solid #F4A261', color: '#E76F51', borderRadius: 20, padding: '8px 20px',
                                fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                            }}>
                                <RefreshCw size={15} /> {showSwap ? 'Hide Options' : 'Choose Swap'}
                            </button>
                        </div>
                        {swapped && (
                            <div style={{ background: '#E8F5EE', borderRadius: 16, padding: '14px 18px', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
                                <Check size={18} color="#2D6A4F" />
                                <span style={{ fontWeight: 600, color: '#2D6A4F', fontSize: 14 }}>Swapped to: {swapped}! Updated instantly. No charge.</span>
                            </div>
                        )}
                        {showSwap && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                                {SWAP_MEALS.map(m => (
                                    <button key={m.name} onClick={() => { setSwapped(m.name); setShowSwap(false) }} style={{
                                        background: '#FFFDF5', border: '2px solid #e8e2d9', borderRadius: 20,
                                        padding: '20px 16px', cursor: 'pointer', textAlign: 'center',
                                        transition: 'all 0.2s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#F4A261'; e.currentTarget.style.background = '#FFF3E8' }}
                                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8e2d9'; e.currentTarget.style.background = '#FFFDF5' }}
                                    >
                                        <div style={{ fontSize: 40, marginBottom: 8 }}>{m.emoji}</div>
                                        <div style={{ fontWeight: 700, fontSize: 14, color: '#1A1A2E', marginBottom: 4 }}>{m.name}</div>
                                        <div style={{ fontSize: 12, color: '#2D6A4F', fontWeight: 600, marginBottom: 4 }}>{m.tag}</div>
                                        <div style={{ fontSize: 12, color: '#F4A261', fontWeight: 600 }}>🔥 {m.cal} kcal</div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    )
}
