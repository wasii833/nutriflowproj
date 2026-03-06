import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, Leaf } from 'lucide-react'

const STEPS = [
    { id: 1, title: 'What\'s your goal?', subtitle: 'We\'ll build your nutrition plan around it.' },
    { id: 2, title: 'Your body metrics', subtitle: 'Helps us calculate accurate calorie targets.' },
    { id: 3, title: 'Cuisine preferences', subtitle: 'We personalise every meal to your taste.' },
    { id: 4, title: 'Any allergies or restrictions?', subtitle: 'Your safety is our priority.' },
    { id: 5, title: 'Set your weekly budget', subtitle: 'We optimise ingredients within your range.' },
    { id: 6, title: 'Your personalised plan is ready!', subtitle: 'Review your AI-generated meal plan preview.' },
]

const GOALS = [
    { id: 'weight-loss', label: 'Weight Loss', emoji: '🔥', desc: 'Calorie deficit, high protein' },
    { id: 'muscle-gain', label: 'Muscle Gain', emoji: '💪', desc: 'High protein, calorie surplus' },
    { id: 'balanced', label: 'Balanced Diet', emoji: '⚖️', desc: 'All-round nutrition' },
    { id: 'diabetic', label: 'Diabetic Friendly', emoji: '🩺', desc: 'Low GI, controlled carbs' },
]

const CUISINES = ['Indian', 'Mediterranean', 'Asian', 'Mexican', 'Continental', 'Middle Eastern', 'Japanese', 'American']
const ALLERGIES = ['Gluten', 'Dairy', 'Nuts', 'Eggs', 'Soy', 'Shellfish', 'Fish', 'None']
const BUDGETS = [
    { id: 'basic', label: 'Basic', price: '$40/week', desc: 'Simple, wholesome meals' },
    { id: 'standard', label: 'Standard', price: '$60/week', desc: 'Varied & premium ingredients' },
    { id: 'premium', label: 'Premium', price: '$90/week', desc: 'Gourmet & organic choices' },
]

const PREVIEW_PLAN = [
    { day: 'Mon', breakfast: '🥣 Protein Oats', lunch: '🥗 Grain Bowl', dinner: '🍛 Chicken Curry' },
    { day: 'Tue', breakfast: '🍳 Veggie Omelette', lunch: '🌮 Chicken Wrap', dinner: '🐟 Baked Salmon' },
    { day: 'Wed', breakfast: '🫐 Berry Smoothie', lunch: '🥛 Lentil Soup', dinner: '🍝 Zucchini Pasta' },
    { day: 'Thu', breakfast: '🥑 Avo Toast', lunch: '🐔 Grilled Chicken', dinner: '🥘 Chickpea Stew' },
    { day: 'Fri', breakfast: '🥞 Protein Pancakes', lunch: '🌯 Buddha Wrap', dinner: '🍲 Veggie Biryani' },
]

export default function Onboarding() {
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [form, setForm] = useState({
        goal: '', age: '', weight: '', height: '', activity: 'moderate',
        cuisines: [], allergies: [], budget: 'standard',
    })

    const current = STEPS[step]
    const progress = ((step + 1) / STEPS.length) * 100

    function toggle(field, val) {
        setForm(f => ({
            ...f,
            [field]: f[field].includes(val) ? f[field].filter(x => x !== val) : [...f[field], val],
        }))
    }

    return (
        <div style={{ minHeight: '100vh', background: '#FFFDF5', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ background: '#2D6A4F', borderRadius: 8, padding: '5px 7px' }}>
                        <Leaf size={18} color="#fff" />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: 20, color: '#2D6A4F' }}>NutriFlow</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#3D405B' }}>Step {step + 1} of {STEPS.length}</span>
            </div>

            {/* Progress bar */}
            <div style={{ height: 4, background: '#e8e2d9' }}>
                <div style={{ height: '100%', background: 'linear-gradient(90deg, #2D6A4F, #40916C)', width: `${progress}%`, transition: 'width 0.4s ease', borderRadius: 2 }} />
            </div>

            {/* Step dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, padding: '24px 0 0' }}>
                {STEPS.map((s, i) => (
                    <div key={s.id} style={{
                        width: i === step ? 28 : 10, height: 10, borderRadius: 5,
                        background: i < step ? '#2D6A4F' : i === step ? '#F4A261' : '#e8e2d9',
                        transition: 'all 0.3s',
                    }} />
                ))}
            </div>

            {/* Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 24px', maxWidth: 720, margin: '0 auto', width: '100%' }}>
                <h2 style={{ fontSize: 30, fontWeight: 800, color: '#1A1A2E', textAlign: 'center', marginBottom: 8 }}>{current.title}</h2>
                <p style={{ fontSize: 16, color: '#3D405B', textAlign: 'center', marginBottom: 36 }}>{current.subtitle}</p>

                {/* Step 1 – Goal */}
                {step === 0 && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, width: '100%' }}>
                        {GOALS.map(g => (
                            <button key={g.id} onClick={() => setForm(f => ({ ...f, goal: g.id }))} style={{
                                background: form.goal === g.id ? '#E8F5EE' : '#fff',
                                border: form.goal === g.id ? '2px solid #2D6A4F' : '2px solid #e8e2d9',
                                borderRadius: 20, padding: '28px 20px', cursor: 'pointer', textAlign: 'center',
                                transition: 'all 0.2s', transform: form.goal === g.id ? 'scale(1.02)' : 'scale(1)',
                            }}>
                                <div style={{ fontSize: 40, marginBottom: 10 }}>{g.emoji}</div>
                                <div style={{ fontWeight: 700, fontSize: 16, color: '#1A1A2E', marginBottom: 6 }}>{g.label}</div>
                                <div style={{ fontSize: 13, color: '#3D405B' }}>{g.desc}</div>
                                {form.goal === g.id && <div style={{ marginTop: 10 }}><Check size={18} color="#2D6A4F" /></div>}
                            </button>
                        ))}
                    </div>
                )}

                {/* Step 2 – Metrics */}
                {step === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%', maxWidth: 440 }}>
                        {[
                            { label: 'Age', field: 'age', placeholder: '28', unit: 'years' },
                            { label: 'Weight', field: 'weight', placeholder: '70', unit: 'kg' },
                            { label: 'Height', field: 'height', placeholder: '170', unit: 'cm' },
                        ].map(inp => (
                            <div key={inp.field}>
                                <label style={{ fontWeight: 600, fontSize: 15, color: '#1A1A2E', display: 'block', marginBottom: 8 }}>{inp.label}</label>
                                <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '2px solid #e8e2d9', borderRadius: 14, overflow: 'hidden' }}>
                                    <input
                                        type="number" placeholder={inp.placeholder} value={form[inp.field]}
                                        onChange={e => setForm(f => ({ ...f, [inp.field]: e.target.value }))}
                                        style={{ flex: 1, border: 'none', outline: 'none', padding: '14px 16px', fontSize: 16, background: 'transparent', color: '#1A1A2E' }}
                                    />
                                    <span style={{ padding: '0 16px', color: '#3D405B', fontWeight: 600, fontSize: 14 }}>{inp.unit}</span>
                                </div>
                            </div>
                        ))}
                        <div>
                            <label style={{ fontWeight: 600, fontSize: 15, color: '#1A1A2E', display: 'block', marginBottom: 8 }}>Activity Level</label>
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                {['sedentary', 'light', 'moderate', 'active', 'very active'].map(lvl => (
                                    <button key={lvl} onClick={() => setForm(f => ({ ...f, activity: lvl }))} style={{
                                        background: form.activity === lvl ? '#2D6A4F' : '#fff',
                                        color: form.activity === lvl ? '#fff' : '#3D405B',
                                        border: '2px solid', borderColor: form.activity === lvl ? '#2D6A4F' : '#e8e2d9',
                                        borderRadius: 20, padding: '8px 16px', cursor: 'pointer', fontWeight: 600, fontSize: 13, textTransform: 'capitalize',
                                        transition: 'all 0.2s',
                                    }}>
                                        {lvl}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3 – Cuisines */}
                {step === 2 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
                        {CUISINES.map(c => (
                            <button key={c} onClick={() => toggle('cuisines', c)} style={{
                                background: form.cuisines.includes(c) ? '#2D6A4F' : '#fff',
                                color: form.cuisines.includes(c) ? '#fff' : '#1A1A2E',
                                border: '2px solid', borderColor: form.cuisines.includes(c) ? '#2D6A4F' : '#e8e2d9',
                                borderRadius: 30, padding: '12px 24px', cursor: 'pointer', fontWeight: 600, fontSize: 15,
                                transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
                            }}>
                                {form.cuisines.includes(c) && <Check size={14} />} {c}
                            </button>
                        ))}
                    </div>
                )}

                {/* Step 4 – Allergies */}
                {step === 3 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
                        {ALLERGIES.map(a => (
                            <button key={a} onClick={() => toggle('allergies', a)} style={{
                                background: form.allergies.includes(a) ? '#E76F51' : '#fff',
                                color: form.allergies.includes(a) ? '#fff' : '#1A1A2E',
                                border: '2px solid', borderColor: form.allergies.includes(a) ? '#E76F51' : '#e8e2d9',
                                borderRadius: 30, padding: '12px 24px', cursor: 'pointer', fontWeight: 600, fontSize: 15,
                                transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
                            }}>
                                {form.allergies.includes(a) && <Check size={14} />} {a}
                            </button>
                        ))}
                    </div>
                )}

                {/* Step 5 – Budget */}
                {step === 4 && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, width: '100%' }}>
                        {BUDGETS.map(b => (
                            <button key={b.id} onClick={() => setForm(f => ({ ...f, budget: b.id }))} style={{
                                background: form.budget === b.id ? '#E8F5EE' : '#fff',
                                border: form.budget === b.id ? '2px solid #2D6A4F' : '2px solid #e8e2d9',
                                borderRadius: 20, padding: '32px 24px', cursor: 'pointer', textAlign: 'center',
                                transition: 'all 0.2s', transform: form.budget === b.id ? 'scale(1.03)' : 'scale(1)',
                            }}>
                                <div style={{ fontWeight: 800, fontSize: 22, color: '#F4A261', marginBottom: 8 }}>{b.price}</div>
                                <div style={{ fontWeight: 700, fontSize: 16, color: '#1A1A2E', marginBottom: 6 }}>{b.label}</div>
                                <div style={{ fontSize: 13, color: '#3D405B' }}>{b.desc}</div>
                                {form.budget === b.id && <div style={{ marginTop: 12, color: '#2D6A4F' }}><Check size={18} color="#2D6A4F" /></div>}
                            </button>
                        ))}
                    </div>
                )}

                {/* Step 6 – Plan preview */}
                {step === 5 && (
                    <div style={{ width: '100%' }}>
                        <div style={{ background: '#E8F5EE', borderRadius: 16, padding: '20px 24px', marginBottom: 28, display: 'flex', alignItems: 'center', gap: 12 }}>
                            <Check size={24} color="#2D6A4F" />
                            <div>
                                <div style={{ fontWeight: 700, color: '#1A1A2E', fontSize: 16 }}>Plan generated successfully! 🎉</div>
                                <div style={{ fontSize: 14, color: '#2D6A4F', marginTop: 2 }}>Goal: <strong style={{ textTransform: 'capitalize' }}>{form.goal.replace('-', ' ') || 'Balanced'}</strong> · Budget: <strong style={{ textTransform: 'capitalize' }}>{form.budget}</strong></div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {PREVIEW_PLAN.map(day => (
                                <div key={day.day} style={{
                                    background: '#fff', borderRadius: 16, padding: '16px 20px',
                                    border: '1px solid #f0ede6', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
                                }}>
                                    <div style={{ fontWeight: 800, fontSize: 16, color: '#2D6A4F', minWidth: 40 }}>{day.day}</div>
                                    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                                        <span style={{ fontSize: 14, color: '#3D405B' }}>🌅 {day.breakfast}</span>
                                        <span style={{ fontSize: 14, color: '#3D405B' }}>☀️ {day.lunch}</span>
                                        <span style={{ fontSize: 14, color: '#3D405B' }}>🌙 {day.dinner}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation buttons */}
            <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', maxWidth: 720, margin: '0 auto', width: '100%' }}>
                <button onClick={() => step > 0 && setStep(s => s - 1)} disabled={step === 0} style={{
                    background: step === 0 ? '#f0ede6' : '#fff', border: '2px solid', borderColor: step === 0 ? '#f0ede6' : '#2D6A4F',
                    color: step === 0 ? '#aaa' : '#2D6A4F', padding: '14px 28px', borderRadius: 30, fontWeight: 700, fontSize: 15,
                    cursor: step === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.2s',
                }}>
                    <ChevronLeft size={18} /> Back
                </button>
                <button
                    onClick={() => step < STEPS.length - 1 ? setStep(s => s + 1) : navigate('/dashboard')}
                    style={{
                        background: '#F4A261', color: '#fff', border: 'none', padding: '14px 32px',
                        borderRadius: 30, fontWeight: 700, fontSize: 15, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 18px rgba(244,162,97,0.4)', transition: 'transform 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    {step === STEPS.length - 1 ? 'Go to Dashboard 🚀' : 'Continue'} <ChevronRight size={18} />
                </button>
            </div>
        </div>
    )
}
