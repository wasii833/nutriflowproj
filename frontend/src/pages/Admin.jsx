import { useState } from 'react'
import Navbar from '../components/Navbar'
import { Plus, Pencil, Trash2, Search, Users, UtensilsCrossed, TrendingUp, Download } from 'lucide-react'

const INITIAL_MEALS = [
    { id: 1, emoji: '🥗', name: 'Mediterranean Grain Bowl', cal: 480, protein: 32, cost: 8.50, tag: 'Vegetarian', demand: 148, active: true },
    { id: 2, emoji: '🍛', name: 'Turmeric Chicken Curry', cal: 520, protein: 45, cost: 10.00, tag: 'High Protein', demand: 214, active: true },
    { id: 3, emoji: '🐟', name: 'Lemon Herb Salmon', cal: 460, protein: 42, cost: 13.50, tag: 'Omega Rich', demand: 96, active: true },
    { id: 4, emoji: '🥘', name: 'Chickpea Stew', cal: 390, protein: 19, cost: 7.00, tag: 'Vegan', demand: 78, active: false },
    { id: 5, emoji: '🍝', name: 'Zucchini Pasta', cal: 410, protein: 22, cost: 9.50, tag: 'Low Carb', demand: 103, active: true },
]

const STATS = [
    { icon: <Users size={22} color="#2D6A4F" />, label: 'Active Subscribers', val: '10,482', bg: '#E8F5EE', color: '#2D6A4F' },
    { icon: <UtensilsCrossed size={22} color="#F4A261" />, label: 'Meals Delivered Today', val: '3,241', bg: '#FFF3E8', color: '#F4A261' },
    { icon: <TrendingUp size={22} color="#40916C" />, label: 'Weekly Revenue', val: '$628,920', bg: '#E8F5EE', color: '#40916C' },
    { icon: <Download size={22} color="#E76F51" />, label: 'Avg Feedback Score', val: '4.8 / 5', bg: '#FFF3E8', color: '#E76F51' },
]

export default function Admin() {
    const [meals, setMeals] = useState(INITIAL_MEALS)
    const [search, setSearch] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState({ name: '', emoji: '🍽️', cal: '', protein: '', cost: '', tag: 'Vegetarian' })
    const [activeTab, setActiveTab] = useState('meals')

    const filtered = meals.filter(m => m.name.toLowerCase().includes(search.toLowerCase()))

    function openAddForm() {
        setForm({ name: '', emoji: '🍽️', cal: '', protein: '', cost: '', tag: 'Vegetarian' })
        setEditingId(null)
        setShowForm(true)
    }

    function openEdit(meal) {
        setForm({ name: meal.name, emoji: meal.emoji, cal: meal.cal, protein: meal.protein, cost: meal.cost, tag: meal.tag })
        setEditingId(meal.id)
        setShowForm(true)
    }

    function handleSave() {
        if (!form.name) return
        if (editingId) {
            setMeals(m => m.map(x => x.id === editingId ? { ...x, ...form, cal: +form.cal, protein: +form.protein, cost: +form.cost } : x))
        } else {
            setMeals(m => [...m, { id: Date.now(), ...form, cal: +form.cal, protein: +form.protein, cost: +form.cost, demand: 0, active: true }])
        }
        setShowForm(false)
    }

    function deleteMeal(id) {
        setMeals(m => m.filter(x => x.id !== id))
    }

    function toggleActive(id) {
        setMeals(m => m.map(x => x.id === id ? { ...x, active: !x.active } : x))
    }

    return (
        <div style={{ background: '#FFFDF5', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '36px 24px' }}>

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
                    <div>
                        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1A1A2E', marginBottom: 6 }}>Admin Panel</h1>
                        <p style={{ fontSize: 16, color: '#3D405B' }}>Manage meals, subscriptions, and platform operations.</p>
                    </div>
                    <div style={{ display: 'flex', gap: 12 }}>
                        <button onClick={() => alert('Delivery list exported!')} style={{ background: '#fff', border: '2px solid #2D6A4F', color: '#2D6A4F', borderRadius: 20, padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Download size={15} /> Export Deliveries
                        </button>
                        <button onClick={openAddForm} style={{ background: '#2D6A4F', border: 'none', color: '#fff', borderRadius: 20, padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 4px 16px rgba(45,106,79,0.3)' }}>
                            <Plus size={15} /> Add Meal
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 32 }}>
                    {STATS.map(s => (
                        <div key={s.label} style={{ background: '#fff', borderRadius: 20, padding: '22px 24px', boxShadow: '0 4px 18px rgba(0,0,0,0.05)', border: '1px solid #f0ede6', display: 'flex', gap: 16, alignItems: 'center' }}>
                            <div style={{ background: s.bg, borderRadius: 14, padding: 12 }}>{s.icon}</div>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: 22, color: s.color }}>{s.val}</div>
                                <div style={{ fontSize: 12, color: '#3D405B', fontWeight: 500, marginTop: 2 }}>{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tab bar */}
                <div style={{ display: 'flex', gap: 4, background: '#f0ede6', borderRadius: 16, padding: 4, marginBottom: 24, width: 'fit-content' }}>
                    {['meals', 'users'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} style={{
                            background: activeTab === tab ? '#fff' : 'transparent', border: 'none',
                            borderRadius: 12, padding: '8px 20px', fontWeight: 700, fontSize: 14,
                            color: activeTab === tab ? '#1A1A2E' : '#3D405B', cursor: 'pointer',
                            textTransform: 'capitalize', boxShadow: activeTab === tab ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                            transition: 'all 0.2s',
                        }}>{tab === 'meals' ? '🍽️ Meals' : '👥 Subscribers'}</button>
                    ))}
                </div>

                {activeTab === 'meals' && (
                    <div style={{ background: '#fff', borderRadius: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6', overflow: 'hidden' }}>
                        {/* Toolbar */}
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid #f0ede6', display: 'flex', gap: 12, alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f0ede6', borderRadius: 14, padding: '10px 16px', flex: 1, maxWidth: 340 }}>
                                <Search size={16} color="#3D405B" />
                                <input
                                    value={search} onChange={e => setSearch(e.target.value)}
                                    placeholder="Search meals..."
                                    style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 14, color: '#1A1A2E', width: '100%' }}
                                />
                            </div>
                            <span style={{ fontSize: 14, color: '#3D405B', fontWeight: 500 }}>{filtered.length} meals</span>
                        </div>

                        {/* Meal rows */}
                        <div>
                            {filtered.map((meal, i) => (
                                <div key={meal.id} style={{
                                    display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px',
                                    borderBottom: i < filtered.length - 1 ? '1px solid #f0ede6' : 'none',
                                    opacity: meal.active ? 1 : 0.5, transition: 'opacity 0.2s',
                                }}>
                                    <div style={{ fontSize: 36, width: 48, textAlign: 'center' }}>{meal.emoji}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 700, fontSize: 15, color: '#1A1A2E', marginBottom: 4 }}>{meal.name}</div>
                                        <div style={{ display: 'flex', gap: 12 }}>
                                            <span style={{ fontSize: 13, color: '#F4A261', fontWeight: 600 }}>🔥 {meal.cal} kcal</span>
                                            <span style={{ fontSize: 13, color: '#2D6A4F', fontWeight: 600 }}>💪 {meal.protein}g</span>
                                            <span style={{ fontSize: 13, color: '#3D405B' }}>📦 {meal.demand} orders</span>
                                        </div>
                                    </div>
                                    <span style={{ background: '#E8F5EE', color: '#2D6A4F', fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 10 }}>{meal.tag}</span>
                                    <span style={{ fontWeight: 800, fontSize: 16, color: '#1A1A2E' }}>${meal.cost.toFixed(2)}</span>

                                    <button onClick={() => toggleActive(meal.id)} style={{
                                        background: meal.active ? '#E8F5EE' : '#f0ede6', border: 'none', borderRadius: 20,
                                        padding: '6px 14px', cursor: 'pointer', fontWeight: 600, fontSize: 12,
                                        color: meal.active ? '#2D6A4F' : '#3D405B', transition: 'all 0.2s',
                                    }}>
                                        {meal.active ? '✓ Active' : 'Inactive'}
                                    </button>
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button onClick={() => openEdit(meal)} style={{ background: '#FFF3E8', border: 'none', borderRadius: 12, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
                                            onMouseEnter={e => e.currentTarget.style.background = '#F4A261'}
                                            onMouseLeave={e => e.currentTarget.style.background = '#FFF3E8'}
                                        >
                                            <Pencil size={15} color="#E76F51" />
                                        </button>
                                        <button onClick={() => deleteMeal(meal.id)} style={{ background: '#fff0f0', border: 'none', borderRadius: 12, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
                                            onMouseEnter={e => e.currentTarget.style.background = '#ffdddd'}
                                            onMouseLeave={e => e.currentTarget.style.background = '#fff0f0'}
                                        >
                                            <Trash2 size={15} color="#E76F51" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div style={{ background: '#fff', borderRadius: 24, padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0ede6' }}>
                        {[
                            { name: 'Priya Sharma', plan: 'Standard', joined: 'Jan 12, 2026', status: 'Active', meals: 48 },
                            { name: 'Marcus Thompson', plan: 'Premium', joined: 'Dec 5, 2025', status: 'Active', meals: 102 },
                            { name: 'Aisha Khan', plan: 'Basic', joined: 'Feb 1, 2026', status: 'Paused', meals: 21 },
                            { name: 'David Chen', plan: 'Standard', joined: 'Nov 20, 2025', status: 'Active', meals: 134 },
                        ].map((u, i, arr) => (
                            <div key={u.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: i < arr.length - 1 ? '1px solid #f0ede6' : 'none', flexWrap: 'wrap', gap: 10 }}>
                                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                                    <div style={{ width: 44, height: 44, borderRadius: 14, background: '#E8F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18, color: '#2D6A4F' }}>
                                        {u.name[0]}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 15, color: '#1A1A2E' }}>{u.name}</div>
                                        <div style={{ fontSize: 13, color: '#3D405B' }}>Joined {u.joined} · {u.meals} meals</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                    <span style={{ background: u.plan === 'Premium' ? '#FFF3E8' : '#E8F5EE', color: u.plan === 'Premium' ? '#F4A261' : '#2D6A4F', fontSize: 13, fontWeight: 600, padding: '4px 12px', borderRadius: 10 }}>{u.plan}</span>
                                    <span style={{ background: u.status === 'Active' ? '#E8F5EE' : '#f0ede6', color: u.status === 'Active' ? '#2D6A4F' : '#3D405B', fontSize: 13, fontWeight: 600, padding: '4px 12px', borderRadius: 10 }}>{u.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Add/Edit Form Modal */}
                {showForm && (
                    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)', padding: 24 }}>
                        <div style={{ background: '#fff', borderRadius: 28, padding: '36px', width: '100%', maxWidth: 480, boxShadow: '0 24px 60px rgba(0,0,0,0.15)' }}>
                            <h3 style={{ fontSize: 22, fontWeight: 800, color: '#1A1A2E', marginBottom: 24 }}>
                                {editingId ? '✏️ Edit Meal' : '➕ Add New Meal'}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {[
                                    { label: 'Meal Name', field: 'name', type: 'text', placeholder: 'e.g. Avocado Power Bowl' },
                                    { label: 'Emoji', field: 'emoji', type: 'text', placeholder: '🥗' },
                                    { label: 'Calories (kcal)', field: 'cal', type: 'number', placeholder: '480' },
                                    { label: 'Protein (g)', field: 'protein', type: 'number', placeholder: '32' },
                                    { label: 'Cost ($)', field: 'cost', type: 'number', placeholder: '8.50' },
                                ].map(inp => (
                                    <div key={inp.field}>
                                        <label style={{ fontWeight: 600, fontSize: 13, color: '#3D405B', display: 'block', marginBottom: 6 }}>{inp.label}</label>
                                        <input
                                            type={inp.type} placeholder={inp.placeholder} value={form[inp.field]}
                                            onChange={e => setForm(f => ({ ...f, [inp.field]: e.target.value }))}
                                            style={{ width: '100%', border: '2px solid #e8e2d9', borderRadius: 12, padding: '11px 14px', fontSize: 15, outline: 'none', color: '#1A1A2E', fontFamily: 'inherit', boxSizing: 'border-box' }}
                                        />
                                    </div>
                                ))}
                                <div>
                                    <label style={{ fontWeight: 600, fontSize: 13, color: '#3D405B', display: 'block', marginBottom: 6 }}>Dietary Tag</label>
                                    <select value={form.tag} onChange={e => setForm(f => ({ ...f, tag: e.target.value }))} style={{ width: '100%', border: '2px solid #e8e2d9', borderRadius: 12, padding: '11px 14px', fontSize: 15, outline: 'none', color: '#1A1A2E', background: '#fff', fontFamily: 'inherit' }}>
                                        {['Vegetarian', 'Vegan', 'High Protein', 'Low Carb', 'Omega Rich', 'Keto', 'Diabetic Friendly'].map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
                                <button onClick={() => setShowForm(false)} style={{ flex: 1, background: '#f0ede6', border: 'none', borderRadius: 16, padding: '13px', fontWeight: 700, fontSize: 15, color: '#3D405B', cursor: 'pointer' }}>
                                    Cancel
                                </button>
                                <button onClick={handleSave} style={{ flex: 2, background: '#2D6A4F', border: 'none', borderRadius: 16, padding: '13px', fontWeight: 700, fontSize: 15, color: '#fff', cursor: 'pointer', boxShadow: '0 4px 18px rgba(45,106,79,0.3)' }}>
                                    {editingId ? 'Save Changes' : 'Add Meal'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}
