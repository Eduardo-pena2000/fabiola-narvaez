import { useState } from 'react';
import { Clock, Flame, Users, ChevronRight, Heart, BookOpen, Search } from 'lucide-react';

/* Blueberry SVG */
function Blueberry({ size = 32, style = {}, rotate = 0 }) {
    const id = `bg${Math.random().toString(36).slice(2, 6)}`;
    return (
        <svg width={size} height={size * 1.1} viewBox="0 0 40 44" fill="none"
            style={{ ...style, transform: `rotate(${rotate}deg) ${style.transform || ''}` }}>
            <ellipse cx="20" cy="24" rx="17" ry="18" fill="var(--color-blueberry)" />
            <ellipse cx="20" cy="24" rx="17" ry="18" fill={`url(#${id})`} />
            <ellipse cx="14" cy="18" rx="5" ry="4" fill="rgba(255,255,255,0.22)" />
            <path d="M14 8 C14 4 17 2 20 5" stroke="var(--color-blueberry-light)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M20 5 C23 2 26 4 26 8" stroke="var(--color-blueberry-light)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <circle cx="17" cy="9" r="0.8" fill="var(--color-blueberry-dark)" opacity="0.5" />
            <circle cx="20" cy="8" r="0.8" fill="var(--color-blueberry-dark)" opacity="0.5" />
            <circle cx="23" cy="9" r="0.8" fill="var(--color-blueberry-dark)" opacity="0.5" />
            <defs>
                <radialGradient id={id} cx="0.35" cy="0.3" r="0.7">
                    <stop offset="0%" stopColor="rgba(155,142,196,0.4)" />
                    <stop offset="100%" stopColor="rgba(53,45,94,0.55)" />
                </radialGradient>
            </defs>
        </svg>
    );
}

function BlueberryCluster({ size = 28, style = {} }) {
    return (
        <div style={{ position: 'relative', width: size * 2.4, height: size * 2.2, ...style }}>
            <Blueberry size={size} style={{ position: 'absolute', top: 0, left: size * 0.5 }} rotate={-5} />
            <Blueberry size={size * 0.85} style={{ position: 'absolute', bottom: 0, left: 0 }} rotate={10} />
            <Blueberry size={size * 0.75} style={{ position: 'absolute', bottom: size * 0.15, right: 0 }} rotate={-8} />
        </div>
    );
}

const recipes = [
    { title: 'Bowl de Açaí con Granola', time: '10 min', calories: '320 kcal', servings: 1, tag: 'Desayuno', emoji: '🫐', img: '/fabiola-food-1.jpeg' },
    { title: 'Ensalada Mediterránea', time: '15 min', calories: '280 kcal', servings: 2, tag: 'Almuerzo', emoji: '🥗', img: '/fabiola-food-2.jpeg' },
    { title: 'Wrap de Pollo y Aguacate', time: '12 min', calories: '350 kcal', servings: 1, tag: 'Almuerzo', emoji: '🌯', img: '/fabiola-food-3.jpeg' },
    { title: 'Smoothie Verde Energizante', time: '5 min', calories: '180 kcal', servings: 1, tag: 'Snack', emoji: '🥤', img: '/fabiola-portrait.jpeg' },
    { title: 'Overnight Oats de Chocolate', time: '5 min', calories: '290 kcal', servings: 1, tag: 'Desayuno', emoji: '🥣', img: '/fabiola-food-1.jpeg' },
    { title: 'Salmón con Verduras al Horno', time: '30 min', calories: '420 kcal', servings: 2, tag: 'Cena', emoji: '🐟', img: '/fabiola-food-2.jpeg' },
];

const categories = ['Todas', 'Desayuno', 'Almuerzo', 'Snack', 'Cena'];

export default function RecetasPage() {
    const [activeCategory, setActiveCategory] = useState('Todas');
    const [hoveredCard, setHoveredCard] = useState(null);

    const filtered = activeCategory === 'Todas' ? recipes : recipes.filter(r => r.tag === activeCategory);

    return (
        <div className="animate-fadeIn">
            {/* ===== HERO BANNER ===== */}
            <section style={{
                paddingTop: 72, position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(160deg, var(--color-blueberry-lighter) 0%, var(--color-cream) 40%, var(--color-blueberry-lighter) 100%)',
            }}>
                <BlueberryCluster size={26} style={{ position: 'absolute', top: '15%', right: '8%', opacity: 0.25, animation: 'floatBadge 5s ease-in-out infinite' }} />
                <Blueberry size={20} style={{ position: 'absolute', top: '40%', left: '5%', opacity: 0.18 }} rotate={12} />
                <BlueberryCluster size={18} style={{ position: 'absolute', bottom: '15%', left: '12%', opacity: 0.12 }} />
                <Blueberry size={16} style={{ position: 'absolute', bottom: '25%', right: '15%', opacity: 0.15 }} rotate={-15} />

                <div className="container" style={{ padding: '4rem 0 3rem', textAlign: 'center' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                        textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '1rem',
                    }}>
                        <Blueberry size={16} /> Recetas <Blueberry size={16} />
                    </div>
                    <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', marginBottom: '1rem' }}>
                        Recetas <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>Saludables</span> 🫐
                    </h1>
                    <p style={{ fontSize: '1.1rem', maxWidth: 500, margin: '0 auto 2rem', color: 'var(--color-text-medium)' }}>
                        Platos deliciosos y nutritivos que puedes preparar fácilmente en casa
                    </p>

                    {/* Category filters */}
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {categories.map(cat => (
                            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                                padding: '0.5rem 1.25rem', borderRadius: 50, border: 'none', cursor: 'pointer',
                                fontSize: '0.85rem', fontWeight: 500, transition: 'all 0.3s ease',
                                background: activeCategory === cat
                                    ? 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))'
                                    : 'rgba(74,63,107,0.06)',
                                color: activeCategory === cat ? '#fff' : 'var(--color-text-medium)',
                                boxShadow: activeCategory === cat ? '0 4px 15px rgba(74,63,107,0.25)' : 'none',
                            }}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== RECIPE CARDS ===== */}
            <section style={{ padding: '4rem 0 6rem', background: '#fff', position: 'relative', overflow: 'hidden' }}>
                <Blueberry size={45} style={{ position: 'absolute', top: '4%', right: '3%', opacity: 0.08 }} rotate={-10} />
                <BlueberryCluster size={22} style={{ position: 'absolute', bottom: '5%', left: '2%', opacity: 0.06 }} />

                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.75rem' }}>
                        {filtered.map((r, i) => (
                            <div key={i}
                                onMouseEnter={() => setHoveredCard(i)}
                                onMouseLeave={() => setHoveredCard(null)}
                                style={{
                                    borderRadius: 24, overflow: 'hidden', cursor: 'pointer',
                                    background: 'linear-gradient(145deg, rgba(74,63,107,0.02), rgba(74,63,107,0.06))',
                                    border: '1px solid rgba(74,63,107,0.06)',
                                    transition: 'all 0.4s ease', position: 'relative',
                                    transform: hoveredCard === i ? 'translateY(-6px)' : 'none',
                                    boxShadow: hoveredCard === i ? '0 20px 50px rgba(74,63,107,0.12)' : '0 2px 10px rgba(0,0,0,0.03)',
                                }}
                            >
                                {/* Image */}
                                <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                                    <img src={r.img} alt={r.title}
                                        style={{
                                            width: '100%', height: '100%', objectFit: 'cover',
                                            transition: 'transform 0.6s ease',
                                            transform: hoveredCard === i ? 'scale(1.06)' : 'scale(1)',
                                        }}
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry-lighter), var(--color-berry-light))';
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute', inset: 0,
                                        background: 'linear-gradient(to top, rgba(53,45,94,0.3) 0%, transparent 50%)',
                                    }} />
                                    {/* Tag pill */}
                                    <div style={{
                                        position: 'absolute', top: '0.75rem', left: '0.75rem',
                                        display: 'flex', alignItems: 'center', gap: 4,
                                        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(10px)',
                                        padding: '0.3rem 0.75rem', borderRadius: 50,
                                        fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-blueberry)',
                                    }}>
                                        {r.emoji} {r.tag}
                                    </div>
                                    {/* Blueberry accent */}
                                    <Blueberry size={20} style={{
                                        position: 'absolute', bottom: '0.5rem', right: '0.75rem', opacity: 0.5,
                                    }} rotate={i * 15} />
                                    {/* Like button */}
                                    <button style={{
                                        position: 'absolute', top: '0.75rem', right: '0.75rem',
                                        width: 36, height: 36, borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
                                        border: 'none', cursor: 'pointer', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        transition: 'transform 0.2s',
                                    }}
                                        onClick={(e) => { e.stopPropagation(); e.currentTarget.style.transform = 'scale(1.2)'; setTimeout(() => e.currentTarget.style.transform = 'scale(1)', 200); }}
                                    >
                                        <Heart size={16} style={{ color: 'var(--color-blueberry)' }} />
                                    </button>
                                </div>

                                {/* Content */}
                                <div style={{ padding: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{r.title}</h3>
                                    <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.78rem', color: 'var(--color-text-light)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Clock size={14} style={{ color: 'var(--color-blueberry-light)' }} /> {r.time}
                                        </span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Flame size={14} style={{ color: 'var(--color-blueberry-light)' }} /> {r.calories}
                                        </span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Users size={14} style={{ color: 'var(--color-blueberry-light)' }} /> {r.servings}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA BANNER ===== */}
            <section style={{
                padding: '4rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                color: '#fff',
            }}>
                <Blueberry size={55} style={{ position: 'absolute', top: -10, left: '8%', opacity: 0.1 }} rotate={10} />
                <BlueberryCluster size={22} style={{ position: 'absolute', bottom: '10%', right: '6%', opacity: 0.15 }} />
                <div className="container">
                    <Blueberry size={28} style={{ margin: '0 auto 1rem', opacity: 0.6 }} />
                    <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: '0.75rem' }}>
                        ¿Quieres recetas personalizadas?
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 450, margin: '0 auto 1.5rem' }}>
                        Agenda una consulta y recibe un plan de recetas adaptado a tus gustos y necesidades
                    </p>
                    <a href="/consulta" className="btn btn-lg" style={{
                        background: '#fff', color: 'var(--color-blueberry)', fontWeight: 600,
                    }}>
                        Agendar consulta <ChevronRight size={18} />
                    </a>
                </div>
            </section>
        </div>
    );
}
