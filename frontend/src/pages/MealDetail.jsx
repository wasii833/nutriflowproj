import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { ArrowLeft, Star, RefreshCw, AlertTriangle, Check } from 'lucide-react'

const MEAL = {
    id: 1, name: 'Mediterranean Grain Bowl', emoji: '🥗', tag: 'Lunch',
    cal: 480, protein: 32, carbs: 52, fats: 14, fiber: 8,
    description: 'A vibrant, nutrient-dense bowl with ancient grains, crisp vegetables, creamy feta, and our signature lemon-herb dressing. High in protein and fiber to keep you full all afternoon.',
    ingredients: [
        { name: 'Quinoa', amount: '100g' },
        { name: 'Cucumber', amount: '80g' },
        { name: 'Cherry Tomatoes', amount: '60g' },
        { name: 'Feta Cheese', amount: '40g' },
        { name: 'Kalamata Olives', amount: '30g' },
        { name: 'Lemon Dressing', amount: '2 tbsp' },
        { name: 'Spinach', amount: '50g' },
        { name: 'Red Onion', amount: '20g' },
    ],
    allergens: ['Dairy'],
    dietaryTags: ['Vegetarian', 'High Protein', 'Gluten Free'],
    ratingHistory: [
        { date: 'Feb 20', taste: 5, portion: 4 },
        { date: 'Mar 1', taste: 5, portion: 5 },
    ],
}

export default function MealDetail() {
    const navigate = useNavigate()
    const [taste, setTaste] = useState(0)
    const [portion, setPortion] = useState(0)
    const [energy, setEnergy] = useState(0)
    const [submitted, setSubmitted] = useState(false)
    const [swapped, setSwapped] = useState(false)

    const macros = [
        { label: 'Calories', val: MEAL.cal, unit: 'kcal', color: '#F4A261', pct: 23 },
        { label: 'Protein', val: MEAL.protein, unit: 'g', color: '#2D6A4F', pct: 64 },
        { label: 'Carbs', val: MEAL.carbs, unit: 'g', color: '#E76F51', pct: 17 },
        { label: 'Fats', val: MEAL.fats, unit: 'g', color: '#40916C', pct: 16 },
        { label: 'Fiber', val: MEAL.fiber, unit: 'g', color: '#1B4332', pct: 29 },
    ]

    function RatingRow({ label, val, setter }) {
        return (
            <div>
                <p style={{ fontWeight: 600, fontSize: 14, color: '#3D405B', marginBottom: 8 }}>{label}</p>
                <div style={{ display: 'flex', gap: 6 }}>
                    {[1, 2, 3, 4, 5].map(r => (
                        <button key={r} onClick={() => setter(r)} style={{
                            background: val >= r ? '#F4A261' : '#f0ede6',
                            border: 'none', borderRadius: 8, width: 40, height: 40, cursor: 'pointer', fontSize: 18,
                            transition: 'all 0.15s', transform: val >= r ? 'scale(1.1)' : 'scale(1)',
                        }}>
                            {val >= r ? '⭐' : '☆'}
                        </button>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div style={{ background: '#FFFDF5', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ maxWidth: 900, margin: '0 auto', padding: '36px 24px' }}>

                {/* Back */}
                <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#2D6A4F', fontWeight: 600, fontSize: 15, cursor: 'pointer', marginBottom: 28 }}>
                    <ArrowLeft size={18} /> Back to Dashboard
                </button>

                {/* Hero */}
                <div style={{ background: '#fff', borderRadius: 28, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', marginBottom: 24 }}>
                    <div style={{ background: 'linear-gradient(135deg, #FFF3E8 0%, #E8F5EE 100%)', height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90 }}>
                        {MEAL.emoji}
                    </div>
                    <div style={{ padding: '28px 32px' }}>
                        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                            <span style={{ background: '#E8F5EE', color: '#2D6A4F', fontWeight: 600, fontSize: 12, padding: '4px 10px', borderRadius: 10 }}>{MEAL.tag}</span>
                            {MEAL.dietaryTags.map(t => (
                                <span key={t} style={{ background: '#FFF3E8', color: '#F4A261', fontWeight: 600, fontSize: 12, padding: '4px 10px', borderRadius: 10 }}>{t}</span>
                            ))}
                        </div>
                        <h1 style={{ fontSize: 30, fontWeight: 900, color: '#1A1A2E', marginBottom: 12 }}>{MEAL.name}</h1>
                        <p style={{ fontSize: 15, color: '#3D405B', lineHeight: 1.7, marginBottom: 24 }}>{MEAL.description}</p>

                        {/* Macro pills */}
                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                            {macros.map(m => (
                                <div key={m.label} style={{ background: '#FFFDF5', border: `2px solid ${m.color}20`, borderRadius: 16, padding: '12px 18px', textAlign: 'center', minWidth: 90 }}>
                                    <div style={{ fontWeight: 800, fontSize: 20, color: m.color }}>{m.val}<span style={{ fontSize: 11, fontWeight: 600 }}>{m.unit}</span></div>
                                    <div style={{ fontSize: 11, color: '#3D405B', fontWeight: 500, marginTop: 2 }}>{m.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

                    {/* Ingredients */}
                    <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 18 }}>Ingredients</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {MEAL.ingredients.map(ing => (
                                <div key={ing.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0ede6', paddingBottom: 10 }}>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E' }}>{ing.name}</span>
                                    <span style={{ fontSize: 13, color: '#3D405B', background: '#f0ede6', borderRadius: 10, padding: '3px 10px' }}>{ing.amount}</span>
                                </div>
                            ))}
                        </div>

                        {/* Allergen warning */}
                        {MEAL.allergens.length > 0 && (
                            <div style={{ marginTop: 20, background: '#FFF8EE', borderRadius: 14, padding: '14px 16px', border: '1px solid #F4A26130', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                <AlertTriangle size={16} color="#F4A261" style={{ marginTop: 2 }} />
                                <div>
                                    <p style={{ fontWeight: 700, fontSize: 13, color: '#E76F51', marginBottom: 4 }}>Allergen Warning</p>
                                    <p style={{ fontSize: 13, color: '#3D405B' }}>Contains: {MEAL.allergens.join(', ')}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions + Rating */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Swap */}
                        <div style={{ background: '#fff', borderRadius: 24, padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 14 }}>Meal Actions</h2>
                            {!swapped ? (
                                <button onClick={() => setSwapped(true)} style={{
                                    width: '100%', background: '#FFF3E8', border: '2px solid #F4A261', color: '#E76F51',
                                    borderRadius: 16, padding: '14px', fontWeight: 700, fontSize: 15, cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12,
                                    transition: 'all 0.2s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#F4A261'}
                                    onMouseLeave={e => e.currentTarget.style.background = '#FFF3E8'}
                                >
                                    <RefreshCw size={17} /> Swap This Meal
                                </button>
                            ) : (
                                <div style={{ background: '#E8F5EE', borderRadius: 16, padding: '14px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                    <Check size={18} color="#2D6A4F" />
                                    <span style={{ fontWeight: 600, color: '#2D6A4F', fontSize: 14 }}>A new meal has been assigned!</span>
                                </div>
                            )}
                            <p style={{ fontSize: 13, color: '#3D405B', textAlign: 'center' }}>Swaps are free and instant. Zero penalties.</p>
                        </div>

                        {/* Feedback */}
                        <div style={{ background: '#fff', borderRadius: 24, padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 18 }}>Rate This Meal</h2>
                            {!submitted ? (
                                <>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
                                        <RatingRow label="Taste 😋" val={taste} setter={setTaste} />
                                        <RatingRow label="Portion Size 🍽️" val={portion} setter={setPortion} />
                                        <RatingRow label="Energy Level after ⚡" val={energy} setter={setEnergy} />
                                    </div>
                                    <button
                                        onClick={() => (taste > 0 && portion > 0 && energy > 0) && setSubmitted(true)}
                                        style={{
                                            width: '100%', background: '#2D6A4F', color: '#fff', border: 'none',
                                            borderRadius: 16, padding: '14px', fontWeight: 700, fontSize: 15, cursor: 'pointer',
                                            opacity: (taste > 0 && portion > 0 && energy > 0) ? 1 : 0.5, transition: 'opacity 0.2s',
                                        }}
                                    >
                                        Submit Feedback
                                    </button>
                                </>
                            ) : (
                                <div style={{ background: '#E8F5EE', borderRadius: 18, padding: '20px', textAlign: 'center' }}>
                                    <div style={{ fontSize: 40, marginBottom: 10 }}>🎉</div>
                                    <p style={{ fontWeight: 700, color: '#2D6A4F', fontSize: 16 }}>Feedback received!</p>
                                    <p style={{ fontSize: 13, color: '#3D405B', marginTop: 6 }}>Your next week's plan will be adjusted accordingly.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Rating history */}
                <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6', marginTop: 24 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 18 }}>Past Ratings for This Meal</h2>
                    <div style={{ display: 'flex', gap: 16 }}>
                        {MEAL.ratingHistory.map(h => (
                            <div key={h.date} style={{ background: '#FFFDF5', borderRadius: 16, padding: '16px 20px', border: '1px solid #f0ede6' }}>
                                <div style={{ fontWeight: 700, color: '#2D6A4F', fontSize: 14, marginBottom: 8 }}>{h.date}</div>
                                <div style={{ display: 'flex', gap: 12 }}>
                                    <div style={{ fontSize: 13, color: '#3D405B' }}>😋 Taste: <strong>{h.taste}/5</strong></div>
                                    <div style={{ fontSize: 13, color: '#3D405B' }}>🍽️ Portion: <strong>{h.portion}/5</strong></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
