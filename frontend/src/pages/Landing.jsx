import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { Zap, RefreshCw, Shield, ChevronRight, Star, ArrowRight } from 'lucide-react'

const HERO_FOOD_ITEMS = [
    { emoji: '🥗', label: 'Grain Bowl', cal: '480 kcal' },
    { emoji: '🍛', label: 'Lentil Curry', cal: '520 kcal' },
    { emoji: '🥑', label: 'Avo Toast', cal: '360 kcal' },
    { emoji: '🍜', label: 'Ramen Bowl', cal: '540 kcal' },
]

const FEATURES = [
    {
        icon: <Zap size={28} color="#2D6A4F" />,
        title: 'Adaptive Meal Engine',
        desc: 'Your AI-powered meal plan evolves weekly based on your goals, taste feedback, and body metrics.',
        bg: '#E8F5EE',
    },
    {
        icon: <RefreshCw size={28} color="#F4A261" />,
        title: 'Feedback Evolution',
        desc: 'Rate your meal. We adjust portions, spice, macros, and cuisine mix automatically for next week.',
        bg: '#FFF3E8',
    },
    {
        icon: <Shield size={28} color="#40916C" />,
        title: 'Flexible & Zero Penalty',
        desc: 'Pause, skip, swap, or freeze anytime. No fees, no commitments. Your subscription, your rules.',
        bg: '#E8F5EE',
    },
]

const STEPS = [
    { num: '01', title: 'Tell us about you', desc: 'Set your goals, allergies, cuisine preferences, and weekly budget.' },
    { num: '02', title: 'Get your meal plan', desc: 'Our AI builds a 7-day personalized plan matched to your nutrition DNA.' },
    { num: '03', title: 'Meals delivered', desc: 'Fresh meals arrive at your door on your chosen schedule.' },
    { num: '04', title: 'Rate & evolve', desc: "Your feedback shapes next week's plan. It gets smarter every cycle." },
]

const TESTIMONIALS = [
    { name: 'Priya S.', goal: 'Weight Loss', rating: 5, text: 'Lost 6kg in 8 weeks and honestly never felt deprived. The meals are restaurant quality!' },
    { name: 'Marcus T.', goal: 'Muscle Gain', rating: 5, text: 'The macro tracking is insane. My protein targets are always hit and the food actually tastes good.' },
    { name: 'Aisha K.', goal: 'Balanced', rating: 5, text: 'I love that it remembers I hate coriander. No other service does that. Feels truly personal.' },
]

const MEALS_SHOWCASE = [
    { emoji: '🥣', name: 'Protein Overnight Oats', tag: 'Breakfast', cal: 390, protein: 28, desc: 'Rolled oats, whey, berries, honey' },
    { emoji: '🥗', name: 'Mediterranean Grain Bowl', tag: 'Lunch', cal: 480, protein: 32, desc: 'Quinoa, cucumber, feta, olives, lemon' },
    { emoji: '🍛', name: 'Turmeric Chicken Curry', tag: 'Dinner', cal: 520, protein: 45, desc: 'Chicken, coconut milk, basmati rice' },
    { emoji: '🥑', name: 'Avocado Power Toast', tag: 'Snack', cal: 310, protein: 14, desc: 'Sourdough, avo, egg, chili flakes' },
]

export default function Landing() {
    return (
        <div style={{ background: '#FFFDF5', minHeight: '100vh' }}>
            <Navbar />

            {/* ── HERO ── */}
            <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px 60px', display: 'flex', alignItems: 'center', gap: 60, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 300 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#E8F5EE', borderRadius: 20, padding: '6px 14px', marginBottom: 24 }}>
                        <span style={{ fontSize: 13, color: '#2D6A4F', fontWeight: 600 }}>🌱 AI-Powered Nutrition Subscription</span>
                    </div>
                    <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 900, color: '#1A1A2E', lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: 24 }}>
                        Eat Smart.<br />
                        <span style={{ color: '#2D6A4F' }}>Feel Amazing.</span><br />
                        Every Week.
                    </h1>
                    <p style={{ fontSize: 18, color: '#3D405B', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
                        Your personalized nutrition subscription that adapts to your body goals, taste, and feedback — automatically, every single week.
                    </p>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        <Link to="/onboarding" style={{
                            background: '#F4A261', color: '#fff', fontWeight: 700, fontSize: 17,
                            padding: '15px 36px', borderRadius: 40, textDecoration: 'none',
                            boxShadow: '0 6px 24px rgba(244,162,97,0.4)', display: 'inline-flex', alignItems: 'center', gap: 8,
                            transition: 'transform 0.2s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Start My Plan <ArrowRight size={18} />
                        </Link>
                        <Link to="/dashboard" style={{
                            background: '#fff', color: '#2D6A4F', fontWeight: 700, fontSize: 17,
                            padding: '15px 36px', borderRadius: 40, textDecoration: 'none',
                            border: '2px solid #2D6A4F', display: 'inline-flex', alignItems: 'center', gap: 8,
                        }}>
                            See Dashboard
                        </Link>
                    </div>
                    <div style={{ display: 'flex', gap: 32, marginTop: 48 }}>
                        {[{ val: '10K+', label: 'Active subscribers' }, { val: '98%', label: 'Plan accuracy' }, { val: '4.9★', label: 'App rating' }].map(s => (
                            <div key={s.label}>
                                <div style={{ fontSize: 24, fontWeight: 800, color: '#2D6A4F' }}>{s.val}</div>
                                <div style={{ fontSize: 13, color: '#3D405B', fontWeight: 500 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hero visual – food cards */}
                <div style={{ flex: 1, minWidth: 300, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    {HERO_FOOD_ITEMS.map((item, i) => (
                        <div key={item.label} style={{
                            background: i % 2 === 0 ? '#fff' : '#FFF3E8',
                            borderRadius: 20, padding: '28px 20px', textAlign: 'center',
                            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                            transform: i === 1 || i === 2 ? 'translateY(16px)' : 'none',
                            transition: 'transform 0.3s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.transform = (i === 1 || i === 2 ? 'translateY(10px)' : 'translateY(-6px)')}
                            onMouseLeave={e => e.currentTarget.style.transform = (i === 1 || i === 2 ? 'translateY(16px)' : 'none')}
                        >
                            <div style={{ fontSize: 52, marginBottom: 10 }}>{item.emoji}</div>
                            <div style={{ fontWeight: 700, fontSize: 15, color: '#1A1A2E' }}>{item.label}</div>
                            <div style={{ fontSize: 13, color: '#2D6A4F', fontWeight: 600, marginTop: 4 }}>{item.cal}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── MEAL SHOWCASE ── */}
            <section style={{ background: '#fff', padding: '80px 24px' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 52 }}>
                        <h2 style={{ fontSize: 38, fontWeight: 800, color: '#1A1A2E', letterSpacing: '-0.5px' }}>Today's Featured Meals</h2>
                        <p style={{ fontSize: 17, color: '#3D405B', marginTop: 12 }}>Hand-crafted by nutritionists. Perfected by your feedback.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
                        {MEALS_SHOWCASE.map(meal => (
                            <div key={meal.name} style={{
                                background: '#FFFDF5', borderRadius: 20, overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(0,0,0,0.12)' }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)' }}
                            >
                                <div style={{ background: '#FFF3E8', height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60 }}>
                                    {meal.emoji}
                                </div>
                                <div style={{ padding: '20px' }}>
                                    <span style={{ background: '#E8F5EE', color: '#2D6A4F', fontWeight: 600, fontSize: 12, padding: '4px 10px', borderRadius: 10 }}>{meal.tag}</span>
                                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1A1A2E', marginTop: 10, marginBottom: 6 }}>{meal.name}</h3>
                                    <p style={{ fontSize: 13, color: '#3D405B' }}>{meal.desc}</p>
                                    <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
                                        <span style={{ fontSize: 13, fontWeight: 600, color: '#F4A261' }}>🔥 {meal.cal} kcal</span>
                                        <span style={{ fontSize: 13, fontWeight: 600, color: '#2D6A4F' }}>💪 {meal.protein}g protein</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section style={{ padding: '80px 24px' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 52 }}>
                        <h2 style={{ fontSize: 38, fontWeight: 800, color: '#1A1A2E', letterSpacing: '-0.5px' }}>Why NutriFlow is Different</h2>
                        <p style={{ fontSize: 17, color: '#3D405B', marginTop: 12 }}>Not a meal kit. Not a marketplace. A nutrition intelligence platform.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
                        {FEATURES.map(f => (
                            <div key={f.title} style={{
                                background: '#fff', borderRadius: 24, padding: '36px 32px',
                                boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #f0ede6',
                                transition: 'transform 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                            >
                                <div style={{ background: f.bg, borderRadius: 14, width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E', marginBottom: 12 }}>{f.title}</h3>
                                <p style={{ fontSize: 15, color: '#3D405B', lineHeight: 1.7 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section style={{ background: '#1B4332', padding: '80px 24px' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 52 }}>
                        <h2 style={{ fontSize: 38, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }}>How It Works</h2>
                        <p style={{ fontSize: 17, color: '#A8D5B5', marginTop: 12 }}>Up and running in under 3 minutes.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 28 }}>
                        {STEPS.map((step, i) => (
                            <div key={step.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}>
                                <div style={{ background: '#F4A261', borderRadius: 14, padding: '10px 16px', fontWeight: 900, fontSize: 14, color: '#fff', marginBottom: 20 }}>
                                    {step.num}
                                </div>
                                <h3 style={{ fontSize: 19, fontWeight: 700, color: '#fff', marginBottom: 10 }}>{step.title}</h3>
                                <p style={{ fontSize: 14, color: '#A8D5B5', lineHeight: 1.7 }}>{step.desc}</p>
                                {i < STEPS.length - 1 && (
                                    <ChevronRight size={24} color="#F4A261" style={{ position: 'absolute', right: -14, top: 10, display: 'block' }} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            <section style={{ padding: '80px 24px' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 52 }}>
                        <h2 style={{ fontSize: 38, fontWeight: 800, color: '#1A1A2E', letterSpacing: '-0.5px' }}>What Our Subscribers Say</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
                        {TESTIMONIALS.map(t => (
                            <div key={t.name} style={{
                                background: '#fff', borderRadius: 24, padding: '32px',
                                boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #f0ede6',
                            }}>
                                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                                    {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} color="#F4A261" fill="#F4A261" />)}
                                </div>
                                <p style={{ fontSize: 15, color: '#3D405B', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>"{t.text}"</p>
                                <div>
                                    <div style={{ fontWeight: 700, color: '#1A1A2E', fontSize: 15 }}>{t.name}</div>
                                    <div style={{ fontSize: 13, color: '#2D6A4F', fontWeight: 600 }}>Goal: {t.goal}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA STRIP ── */}
            <section style={{ background: 'linear-gradient(135deg, #2D6A4F 0%, #40916C 100%)', padding: '80px 24px', textAlign: 'center' }}>
                <h2 style={{ fontSize: 42, fontWeight: 900, color: '#fff', letterSpacing: '-1px', marginBottom: 16 }}>Ready to Transform Your Nutrition?</h2>
                <p style={{ fontSize: 18, color: '#A8D5B5', marginBottom: 36 }}>Join 10,000+ people eating smarter with NutriFlow.</p>
                <Link to="/onboarding" style={{
                    background: '#F4A261', color: '#fff', fontWeight: 800, fontSize: 18,
                    padding: '18px 48px', borderRadius: 40, textDecoration: 'none',
                    boxShadow: '0 8px 32px rgba(244,162,97,0.5)', display: 'inline-flex', alignItems: 'center', gap: 10,
                }}>
                    Start Your Free Week <ArrowRight size={20} />
                </Link>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{ background: '#1A1A2E', padding: '48px 24px', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
                    <div style={{ background: '#2D6A4F', borderRadius: 8, padding: '5px 7px' }}>
                        <span style={{ color: '#fff', fontSize: 18 }}>🌿</span>
                    </div>
                    <span style={{ fontWeight: 800, fontSize: 20, color: '#fff' }}>NutriFlow</span>
                </div>
                <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
                    {['Privacy', 'Terms', 'Contact', 'Blog', 'Careers'].map(l => (
                        <a key={l} href="#" style={{ color: '#A8B5C0', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>{l}</a>
                    ))}
                </div>
                <p style={{ color: '#4A5568', fontSize: 14 }}>© 2026 NutriFlow. All rights reserved. Eat smart. Feel amazing.</p>
            </footer>
        </div>
    )
}
