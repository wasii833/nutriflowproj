import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Pause, RefreshCw, SkipForward, Bell, Flame, Dumbbell, Wheat, Droplets } from 'lucide-react'

const TODAY_MEAL = {
    name: 'Mediterranean Grain Bowl',
    emoji: '🥗',
    tag: 'Lunch',
    cal: 480, protein: 32, carbs: 52, fats: 14,
    ingredients: ['Quinoa', 'Cucumber', 'Cherry Tomatoes', 'Feta Cheese', 'Kalamata Olives', 'Lemon Dressing'],
    allergens: [],
    deliveryTime: '12:30 – 1:00 PM',
}

const MACRO_DATA = [
    { day: 'Mon', protein: 85, carbs: 220, fats: 65 },
    { day: 'Tue', protein: 92, carbs: 195, fats: 70 },
    { day: 'Wed', protein: 78, carbs: 210, fats: 60 },
    { day: 'Thu', protein: 95, carbs: 230, fats: 72 },
    { day: 'Fri', protein: 88, carbs: 200, fats: 68 },
    { day: 'Sat', protein: 0, carbs: 0, fats: 0 },
    { day: 'Sun', protein: 0, carbs: 0, fats: 0 },
]

const UPCOMING = [
    { day: 'Tomorrow', meal: '🍛 Turmeric Chicken Curry', time: '7:00 PM' },
    { day: 'Wednesday', meal: '🥣 Protein Oats + Smoothie', time: '8:00 AM' },
    { day: 'Thursday', meal: '🐟 Lemon Herb Salmon', time: '12:30 PM' },
]

const MACROS = [
    { label: 'Calories', val: '1,840', target: '2,100', icon: <Flame size={18} color="#F4A261" />, color: '#F4A261', pct: 88 },
    { label: 'Protein', val: '88g', target: '120g', icon: <Dumbbell size={18} color="#2D6A4F" />, color: '#2D6A4F', pct: 73 },
    { label: 'Carbs', val: '195g', target: '250g', icon: <Wheat size={18} color="#E76F51" />, color: '#E76F51', pct: 78 },
    { label: 'Fats', val: '62g', target: '80g', icon: <Droplets size={18} color="#40916C" />, color: '#40916C', pct: 78 },
]

export default function Dashboard() {
    const [feedbackGiven, setFeedbackGiven] = useState(false)
    const [rating, setRating] = useState(0)

    return (
        <div style={{ background: '#FFFDF5', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '36px 24px' }}>

                {/* Greeting */}
                <div style={{ marginBottom: 32 }}>
                    <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1A1A2E' }}>Good afternoon 👋</h1>
                    <p style={{ fontSize: 16, color: '#3D405B', marginTop: 6 }}>Here's your nutrition snapshot for today, Friday 6 March</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>

                    {/* Today's Meal */}
                    <div style={{ gridColumn: '1 / 3', background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                            <div>
                                <span style={{ background: '#E8F5EE', color: '#2D6A4F', fontWeight: 600, fontSize: 12, padding: '4px 10px', borderRadius: 10 }}>Today's {TODAY_MEAL.tag}</span>
                                <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1A1A2E', marginTop: 10 }}>{TODAY_MEAL.emoji} {TODAY_MEAL.name}</h2>
                                <p style={{ fontSize: 14, color: '#3D405B', marginTop: 4 }}>🚴 Delivery: {TODAY_MEAL.deliveryTime}</p>
                            </div>
                            <Link to="/meal/1" style={{ background: '#F4A261', color: '#fff', padding: '8px 18px', borderRadius: 20, textDecoration: 'none', fontWeight: 600, fontSize: 14 }}>
                                View Details
                            </Link>
                        </div>

                        {/* Macros row */}
                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
                            {[
                                { label: 'Calories', val: TODAY_MEAL.cal, unit: 'kcal', color: '#F4A261' },
                                { label: 'Protein', val: TODAY_MEAL.protein, unit: 'g', color: '#2D6A4F' },
                                { label: 'Carbs', val: TODAY_MEAL.carbs, unit: 'g', color: '#E76F51' },
                                { label: 'Fats', val: TODAY_MEAL.fats, unit: 'g', color: '#40916C' },
                            ].map(m => (
                                <div key={m.label} style={{ background: '#FFFDF5', borderRadius: 14, padding: '12px 18px', minWidth: 90, textAlign: 'center' }}>
                                    <div style={{ fontWeight: 800, fontSize: 22, color: m.color }}>{m.val}<span style={{ fontSize: 12, fontWeight: 600 }}>{m.unit}</span></div>
                                    <div style={{ fontSize: 12, color: '#3D405B', fontWeight: 500 }}>{m.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Ingredients */}
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: '#3D405B', marginBottom: 8 }}>Ingredients</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {TODAY_MEAL.ingredients.map(ing => (
                                    <span key={ing} style={{ background: '#f0ede6', borderRadius: 20, padding: '5px 12px', fontSize: 13, color: '#1A1A2E', fontWeight: 500 }}>{ing}</span>
                                ))}
                            </div>
                        </div>

                        {/* Quick feedback */}
                        {!feedbackGiven ? (
                            <div style={{ marginTop: 24, background: '#FFFDF5', borderRadius: 16, padding: '16px 20px', border: '1px solid #f0ede6' }}>
                                <p style={{ fontWeight: 600, fontSize: 14, color: '#1A1A2E', marginBottom: 12 }}>How was this meal? 🍽️</p>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    {[1, 2, 3, 4, 5].map(r => (
                                        <button key={r} onClick={() => { setRating(r); setFeedbackGiven(true) }} style={{
                                            fontSize: 24, background: 'none', border: 'none', cursor: 'pointer',
                                            filter: rating >= r ? 'none' : 'grayscale(100%)', transition: 'transform 0.1s',
                                        }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.3)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        >⭐</button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div style={{ marginTop: 24, background: '#E8F5EE', borderRadius: 16, padding: '16px 20px' }}>
                                <p style={{ fontWeight: 600, color: '#2D6A4F', fontSize: 14 }}>✅ Thanks! Your plan will improve based on this feedback.</p>
                            </div>
                        )}
                    </div>

                    {/* Subscription status */}
                    <div style={{ background: 'linear-gradient(135deg, #2D6A4F 0%, #40916C 100%)', borderRadius: 24, padding: '28px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: '#A8D5B5', marginBottom: 4 }}>Active Plan</p>
                            <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Standard 🌿</h3>
                            <p style={{ fontSize: 14, color: '#A8D5B5', marginBottom: 20 }}>$60 / week · 5 meals/day</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                                    <span style={{ color: '#A8D5B5' }}>Next billing</span>
                                    <span style={{ fontWeight: 600 }}>Mar 13, 2026</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                                    <span style={{ color: '#A8D5B5' }}>Wallet balance</span>
                                    <span style={{ fontWeight: 600 }}>$12.50</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                                    <span style={{ color: '#A8D5B5' }}>Streak</span>
                                    <span style={{ fontWeight: 600 }}>🔥 14 days</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
                            <Link to="/subscription" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '10px 16px', borderRadius: 20, textDecoration: 'none', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                                <Pause size={14} /> Pause
                            </Link>
                            <Link to="/subscription" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '10px 16px', borderRadius: 20, textDecoration: 'none', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                                <RefreshCw size={14} /> Swap
                            </Link>
                        </div>
                    </div>

                    {/* Weekly macro chart */}
                    <div style={{ gridColumn: '1 / 3', background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Weekly Protein Intake (g)</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={MACRO_DATA} barSize={32}>
                                <XAxis dataKey="day" tick={{ fontSize: 13, fill: '#3D405B' }} axisLine={false} tickLine={false} />
                                <YAxis hide />
                                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f0ede6', fontSize: 13 }} />
                                <Bar dataKey="protein" radius={[8, 8, 0, 0]}>
                                    {MACRO_DATA.map((entry, index) => (
                                        <Cell key={index} fill={entry.protein === 0 ? '#f0ede6' : index === 4 ? '#F4A261' : '#2D6A4F'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Daily macros targets */}
                    <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Today's Targets</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                            {MACROS.map(m => (
                                <div key={m.label}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: '#1A1A2E' }}>
                                            {m.icon} {m.label}
                                        </div>
                                        <span style={{ fontSize: 13, color: '#3D405B' }}>{m.val} / {m.target}</span>
                                    </div>
                                    <div style={{ background: '#f0ede6', borderRadius: 8, height: 8 }}>
                                        <div style={{ width: `${m.pct}%`, height: '100%', background: m.color, borderRadius: 8, transition: 'width 0.8s ease' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upcoming meals */}
                    <div style={{ gridColumn: '1 / -1', background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E' }}>Upcoming Deliveries</h3>
                            <Bell size={18} color="#F4A261" />
                        </div>
                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                            {UPCOMING.map(u => (
                                <div key={u.day} style={{ background: '#FFFDF5', borderRadius: 16, padding: '16px 20px', border: '1px solid #f0ede6', flex: '1 1 200px' }}>
                                    <div style={{ fontWeight: 700, fontSize: 14, color: '#2D6A4F', marginBottom: 6 }}>{u.day}</div>
                                    <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A2E', marginBottom: 4 }}>{u.meal}</div>
                                    <div style={{ fontSize: 13, color: '#3D405B' }}>⏰ {u.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
