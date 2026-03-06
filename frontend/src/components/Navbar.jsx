import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Leaf, Menu, X } from 'lucide-react'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const location = useLocation()

    const links = [
        { to: '/', label: 'Home' },
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/subscription', label: 'Plans' },
        { to: '/wallet', label: 'Wallet' },
        { to: '/admin', label: 'Admin' },
    ]

    return (
        <nav style={{ background: '#fff', borderBottom: '1px solid #e8e2d9', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                    <div style={{ background: '#2D6A4F', borderRadius: 10, padding: '6px 8px', display: 'flex', alignItems: 'center' }}>
                        <Leaf size={20} color="#fff" />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: 22, color: '#2D6A4F', letterSpacing: '-0.5px' }}>NutriFlow</span>
                </Link>

                {/* Desktop links */}
                <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="desktop-nav">
                    {links.map(l => (
                        <Link
                            key={l.to}
                            to={l.to}
                            style={{
                                textDecoration: 'none',
                                fontWeight: 500,
                                fontSize: 15,
                                color: location.pathname === l.to ? '#2D6A4F' : '#3D405B',
                                borderBottom: location.pathname === l.to ? '2px solid #2D6A4F' : '2px solid transparent',
                                paddingBottom: 2,
                                transition: 'color 0.2s',
                            }}
                        >
                            {l.label}
                        </Link>
                    ))}
                    <Link to="/onboarding" style={{
                        background: '#F4A261', color: '#fff', fontWeight: 700, fontSize: 15,
                        padding: '10px 24px', borderRadius: 30, textDecoration: 'none',
                        boxShadow: '0 4px 15px rgba(244,162,97,0.35)', transition: 'transform 0.2s',
                    }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile hamburger */}
                <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }} className="mobile-menu-btn">
                    {open ? <X size={24} color="#1A1A2E" /> : <Menu size={24} color="#1A1A2E" />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div style={{ background: '#fff', borderTop: '1px solid #e8e2d9', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {links.map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)} style={{ textDecoration: 'none', fontWeight: 600, color: '#1A1A2E', fontSize: 16 }}>{l.label}</Link>
                    ))}
                    <Link to="/onboarding" onClick={() => setOpen(false)} style={{ background: '#F4A261', color: '#fff', fontWeight: 700, fontSize: 15, padding: '12px 24px', borderRadius: 30, textDecoration: 'none', textAlign: 'center' }}>Get Started</Link>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
        </nav>
    )
}
