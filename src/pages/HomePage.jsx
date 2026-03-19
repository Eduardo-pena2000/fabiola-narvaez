import { useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Link } from 'react-router-dom';
import {
    ArrowRight, Star, Heart, Sparkles, Calendar,
    Leaf, ChevronRight, Phone
} from 'lucide-react';

/* ========== BLUEBERRY SVG COMPONENTS ========== */

/* Single blueberry — realistic berry with gradient + crown */
function Blueberry({ size = 32, style = {}, rotate = 0 }) {
    const id = `bg${Math.random().toString(36).slice(2, 6)}`;
    return (
        <svg width={size} height={size * 1.1} viewBox="0 0 40 44" fill="none"
            style={{ ...style, transform: `rotate(${rotate}deg) ${style.transform || ''}` }}>
            <ellipse cx="20" cy="24" rx="17" ry="18" fill="var(--color-blueberry)" />
            <ellipse cx="20" cy="24" rx="17" ry="18" fill={`url(#${id})`} />
            <ellipse cx="14" cy="18" rx="5" ry="4" fill="rgba(255,255,255,0.22)" />
            <ellipse cx="12" cy="16" rx="2.5" ry="2" fill="rgba(255,255,255,0.15)" />
            <path d="M14 8 C14 4 17 2 20 5" stroke="var(--color-blueberry-light)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M20 5 C23 2 26 4 26 8" stroke="var(--color-blueberry-light)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M17 7 C17 3 20 1 20 5" stroke="var(--color-blueberry-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M23 7 C23 3 20 1 20 5" stroke="var(--color-blueberry-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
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

/* Blueberry cluster — 3 berries together */
function BlueberryCluster({ size = 28, style = {} }) {
    return (
        <div style={{ position: 'relative', width: size * 2.4, height: size * 2.2, ...style }}>
            <Blueberry size={size} style={{ position: 'absolute', top: 0, left: size * 0.5 }} rotate={-5} />
            <Blueberry size={size * 0.85} style={{ position: 'absolute', bottom: 0, left: 0 }} rotate={10} />
            <Blueberry size={size * 0.75} style={{ position: 'absolute', bottom: size * 0.15, right: 0 }} rotate={-8} />
        </div>
    );
}

/* Branch with berries — a small decorative twig with blueberries */
function BlueberryBranch({ size = 120, style = {} }) {
    return (
        <div style={{ position: 'relative', width: size, height: size * 0.7, ...style }}>
            {/* Branch line */}
            <svg width={size} height={size * 0.7} viewBox="0 0 120 84" fill="none"
                style={{ position: 'absolute', top: 0, left: 0 }}>
                <path d="M10 50 C30 30, 60 20, 110 35" stroke="var(--color-blueberry-muted)" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M50 30 C45 15, 55 10, 60 18" stroke="var(--color-blueberry-muted)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                {/* Leaves */}
                <ellipse cx="35" cy="35" rx="8" ry="4" fill="var(--color-blueberry-light)" opacity="0.3" transform="rotate(-30 35 35)" />
                <ellipse cx="75" cy="28" rx="9" ry="4" fill="var(--color-blueberry-light)" opacity="0.25" transform="rotate(-20 75 28)" />
            </svg>
            <Blueberry size={size * 0.2} style={{ position: 'absolute', top: '15%', left: '8%' }} rotate={5} />
            <Blueberry size={size * 0.18} style={{ position: 'absolute', top: '5%', left: '25%' }} rotate={-10} />
            <Blueberry size={size * 0.22} style={{ position: 'absolute', top: '30%', right: '15%' }} rotate={8} />
            <Blueberry size={size * 0.16} style={{ position: 'absolute', top: '10%', right: '30%' }} rotate={-5} />
        </div>
    );
}

export default function HomePage() {
    const [hoveredService, setHoveredService] = useState(null);
    const isMobile = useMediaQuery(768);

    const services = [
        {
            num: '01', title: 'Consulta Nutricional',
            desc: 'Evaluación completa y plan personalizado adaptado a tu estilo de vida.',
            link: '/consulta', img: '/fabiola-food.jpeg',
        },
        {
            num: '02', title: 'Programa VIP',
            desc: 'Acompañamiento intensivo con seguimiento semanal y acceso exclusivo.',
            link: '/programa-vip', img: '/fabiola-portrait-2.jpeg',
        },
        {
            num: '03', title: 'Recetas Saludables',
            desc: 'Cocina delicioso sin culpas. Recetas diseñadas para nutrir y disfrutar.',
            link: '/recetas', img: '/food-berries.jpeg',
        },
    ];

    const testimonials = [
        { name: 'María G.', text: 'Cambió mi vida. Bajé 12 kilos sin sentirme a dieta.', initials: 'MG' },
        { name: 'Laura M.', text: 'La mejor inversión en mi salud. Fabiola es increíble.', initials: 'LM' },
        { name: 'Sofía R.', text: 'El programa VIP vale cada peso. Atención excepcional.', initials: 'SR' },
    ];

    return (
        <div className="animate-fadeIn">

            {/* ========================================= */}
            {/* ===== HERO — with blueberry accents ===== */}
            {/* ========================================= */}
            <section style={{
                minHeight: isMobile ? 'auto' : '100vh', maxHeight: isMobile ? 'none' : 900, height: isMobile ? 'auto' : '100vh',
                display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                paddingTop: 72, position: 'relative', overflow: 'hidden',
            }}>
                {/* Left — Text */}
                <div style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    padding: isMobile ? '2rem 1.5rem' : '4rem 3rem 4rem 5rem', position: 'relative',
                    background: 'linear-gradient(180deg, var(--color-cream) 0%, var(--color-blueberry-lighter) 100%)',
                }}>
                    {/* === HERO blueberries === */}
                    <BlueberryCluster size={30} style={{
                        position: 'absolute', top: '6%', right: '8%', opacity: 0.35,
                        animation: 'floatBadge 6s ease-in-out infinite',
                    }} />
                    <Blueberry size={22} style={{
                        position: 'absolute', bottom: '15%', right: '5%', opacity: 0.25,
                        animation: 'floatBadge 5s ease-in-out infinite 1.5s',
                    }} rotate={15} />
                    <Blueberry size={16} style={{
                        position: 'absolute', top: '55%', left: '3%', opacity: 0.2,
                        animation: 'floatBadge 7s ease-in-out infinite 0.8s',
                    }} rotate={-20} />
                    <BlueberryBranch size={100} style={{
                        position: 'absolute', bottom: '5%', left: '15%', opacity: 0.18,
                        transform: 'rotate(10deg)',
                    }} />

                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: 'rgba(74,63,107,0.08)', borderRadius: 50,
                        padding: '0.4rem 1rem', marginBottom: '2rem', width: 'fit-content',
                        fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-blueberry)',
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                    }}>
                        <Sparkles size={14} /> Nutrición personalizada
                    </div>

                    <h1 style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)', marginBottom: '1.5rem', lineHeight: 1.05 }}>
                        Tu bienestar{' '}
                        <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic', position: 'relative' }}>
                            merece
                            <svg style={{ position: 'absolute', bottom: -4, left: 0, width: '100%', height: 12 }} viewBox="0 0 200 12" preserveAspectRatio="none">
                                <path d="M0 8 C40 2, 80 2, 100 6 C120 10, 160 4, 200 6" stroke="var(--color-blueberry-muted)" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.4" />
                            </svg>
                        </span>
                        <br />atención real
                    </h1>

                    <p style={{ fontSize: '1.1rem', maxWidth: 440, marginBottom: '2.5rem', color: 'var(--color-text-medium)', lineHeight: 1.8 }}>
                        Planes nutricionales diseñados para ti. Sin dietas genéricas,
                        sin restricciones. Solo ciencia, amor y resultados.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
                        <Link to="/consulta" className="btn btn-lg" style={{
                            background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                            color: '#fff', boxShadow: '0 6px 25px rgba(74,63,107,0.3)',
                        }}>
                            Agenda tu consulta <ArrowRight size={18} />
                        </Link>
                        <Link to="/sobre-mi" className="btn btn-lg" style={{
                            background: 'transparent', border: '2px solid var(--color-blueberry-light)',
                            color: 'var(--color-blueberry)',
                        }}>
                            Conóceme
                        </Link>
                    </div>

                    <div style={{ display: 'flex', gap: '2.5rem' }}>
                        {[
                            { val: '2,500+', label: 'Pacientes' },
                            { val: '4.9', label: 'Calificación' },
                            { val: '8+', label: 'Años exp.' },
                        ].map((s, i) => (
                            <div key={i}>
                                <div style={{
                                    fontFamily: "'Playfair Display', serif", fontSize: '1.5rem',
                                    fontWeight: 700, color: 'var(--color-blueberry)', lineHeight: 1,
                                }}>{s.val}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', marginTop: 4 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right — Photo */}
                <div style={{
                    position: 'relative',
                    background: 'linear-gradient(160deg, var(--color-blueberry-lighter), var(--color-primary-lighter))',
                    overflow: 'hidden',
                }}>
                    <img src="/fabiola-portrait.jpeg" alt="Fabiola Narvaez"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    {/* Blueberries on photo side */}
                    <BlueberryCluster size={24} style={{
                        position: 'absolute', top: '5%', right: '5%', opacity: 0.5,
                        animation: 'floatBadge 5s ease-in-out infinite 0.5s',
                    }} />
                    <Blueberry size={28} style={{
                        position: 'absolute', top: '40%', right: '3%', opacity: 0.35,
                        animation: 'floatBadge 6s ease-in-out infinite 2s',
                    }} rotate={20} />
                    <Blueberry size={18} style={{
                        position: 'absolute', bottom: '30%', left: '5%', opacity: 0.3,
                        animation: 'floatBadge 4s ease-in-out infinite 1s',
                    }} rotate={-15} />

                    {/* Floating badge */}
                    <div style={{
                        position: 'absolute', bottom: '3rem', left: '2rem',
                        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
                        borderRadius: 20, padding: '1rem 1.5rem',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        animation: 'floatBadge 4s ease-in-out infinite',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: 14,
                                background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-berry))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                            }}>
                                <Leaf size={22} />
                            </div>
                            <div>
                                <strong style={{ fontSize: '0.88rem', display: 'block' }}>Fabiola Narvaez</strong>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Lic. en Nutrición</span>
                            </div>
                        </div>
                    </div>
                    <div style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%',
                        background: 'linear-gradient(to top, rgba(74,63,107,0.15), transparent)',
                    }} />
                </div>
            </section>

            {/* ============================================= */}
            {/* ===== SERVICES — Bento Grid Creative ========= */}
            {/* ============================================= */}
            <section style={{ padding: '6rem 0', background: '#fff', position: 'relative', overflow: 'hidden' }}>
                <Blueberry size={50} style={{ position: 'absolute', top: '3%', right: '4%', opacity: 0.15 }} rotate={-12} />
                <BlueberryCluster size={28} style={{ position: 'absolute', bottom: '6%', left: '2%', opacity: 0.12 }} />
                <BlueberryBranch size={90} style={{ position: 'absolute', top: '8%', left: '3%', opacity: 0.08, transform: 'rotate(-15deg)' }} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <Blueberry size={16} /> Servicios <Blueberry size={16} />
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
                            Lo que puedo hacer <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>por ti</span>
                        </h2>
                    </div>

                    {/* Bento Grid — 1 large + 2 stacked */}
                    <div style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gridAutoRows: '280px',
                        gap: '1.25rem',
                    }}>
                        {/* Large featured card */}
                        <Link to={services[0].link} style={{
                            textDecoration: 'none', color: '#fff', gridRow: '1 / 3',
                            borderRadius: 28, overflow: 'hidden', position: 'relative',
                            transition: 'transform 0.5s ease',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.02)';
                                e.currentTarget.querySelector('img').style.transform = 'scale(1.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                            }}
                        >
                            <img src={services[0].img} alt={services[0].title}
                                style={{
                                    width: '100%', height: '100%', objectFit: 'cover',
                                    transition: 'transform 0.7s ease',
                                }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))';
                                }}
                            />
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(to top, rgba(53,45,94,0.85) 0%, rgba(53,45,94,0.2) 50%, transparent 100%)',
                            }} />
                            <BlueberryCluster size={22} style={{ position: 'absolute', top: '5%', right: '5%', opacity: 0.5 }} />
                            <Blueberry size={18} style={{ position: 'absolute', top: '35%', left: '4%', opacity: 0.35 }} rotate={12} />
                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2.5rem' }}>
                                <div style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 6,
                                    background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)',
                                    padding: '0.3rem 0.8rem', borderRadius: 50, fontSize: '0.7rem',
                                    fontWeight: 600, letterSpacing: '0.1em', marginBottom: '0.75rem',
                                }}>
                                    <Blueberry size={12} /> DESTACADO
                                </div>
                                <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: '#fff' }}>{services[0].title}</h3>
                                <p style={{ fontSize: '1rem', opacity: 0.85, marginBottom: '1rem', maxWidth: 380 }}>{services[0].desc}</p>
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 6,
                                    background: '#fff', color: 'var(--color-blueberry)',
                                    padding: '0.6rem 1.2rem', borderRadius: 50, fontWeight: 600, fontSize: '0.85rem',
                                }}>
                                    Conocer más <ArrowRight size={16} />
                                </span>
                            </div>
                        </Link>

                        {/* Top-right card */}
                        <Link to={services[1].link} style={{
                            textDecoration: 'none', color: '#fff',
                            borderRadius: 28, overflow: 'hidden', position: 'relative',
                            transition: 'transform 0.5s ease',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.02)';
                                e.currentTarget.querySelector('img').style.transform = 'scale(1.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                            }}
                        >
                            <img src={services[1].img} alt={services[1].title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry-light), var(--color-berry))';
                                }}
                            />
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(to top, rgba(53,45,94,0.8) 0%, rgba(53,45,94,0.1) 60%, transparent 100%)',
                            }} />
                            <Blueberry size={20} style={{ position: 'absolute', top: '8%', right: '6%', opacity: 0.45 }} rotate={-10} />
                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 2rem' }}>
                                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.3rem', color: '#fff' }}>{services[1].title}</h3>
                                <p style={{ fontSize: '0.88rem', opacity: 0.8, marginBottom: '0.75rem' }}>{services[1].desc}</p>
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                    fontWeight: 500, fontSize: '0.8rem', opacity: 0.9,
                                }}>
                                    Ver más <ChevronRight size={14} />
                                </span>
                            </div>
                        </Link>

                        {/* Bottom-right card */}
                        <Link to={services[2].link} style={{
                            textDecoration: 'none', color: '#fff',
                            borderRadius: 28, overflow: 'hidden', position: 'relative',
                            transition: 'transform 0.5s ease',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.02)';
                                e.currentTarget.querySelector('img').style.transform = 'scale(1.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                            }}
                        >
                            <img src={services[2].img} alt={services[2].title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-berry), var(--color-blueberry-dark))';
                                }}
                            />
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(to top, rgba(53,45,94,0.8) 0%, rgba(53,45,94,0.1) 60%, transparent 100%)',
                            }} />
                            <BlueberryCluster size={16} style={{ position: 'absolute', top: '8%', left: '5%', opacity: 0.4 }} />
                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 2rem' }}>
                                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.3rem', color: '#fff' }}>{services[2].title}</h3>
                                <p style={{ fontSize: '0.88rem', opacity: 0.8, marginBottom: '0.75rem' }}>{services[2].desc}</p>
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                    fontWeight: 500, fontSize: '0.8rem', opacity: 0.9,
                                }}>
                                    Ver más <ChevronRight size={14} />
                                </span>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============================================ */}
            {/* ===== ABOUT — blueberries on both sides ==== */}
            {/* ============================================ */}
            <section style={{
                padding: '0', background: 'var(--color-cream)',
                display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', minHeight: isMobile ? 'auto' : 550, maxHeight: isMobile ? 'none' : 650,
                position: 'relative',
            }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src="/fabiola-portrait-2.jpeg" alt="Fabiola"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: isMobile ? 300 : 550, maxHeight: isMobile ? 400 : 'none' }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry-lighter), var(--color-berry-light))';
                        }}
                    />
                    {/* Blueberries overlaying the photo */}
                    <BlueberryCluster size={26} style={{
                        position: 'absolute', bottom: '8%', right: '5%', opacity: 0.45,
                        animation: 'floatBadge 5s ease-in-out infinite',
                    }} />
                    <Blueberry size={20} style={{
                        position: 'absolute', top: '10%', left: '8%', opacity: 0.35,
                        animation: 'floatBadge 6s ease-in-out infinite 1s',
                    }} rotate={12} />
                </div>
                <div style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    padding: '3.5rem 4rem 3.5rem 3.5rem', position: 'relative',
                    background: 'linear-gradient(180deg, var(--color-cream), var(--color-blueberry-lighter))',
                }}>
                    {/* Blueberry decorations */}
                    <BlueberryCluster size={30} style={{
                        position: 'absolute', top: '6%', right: '6%', opacity: 0.3,
                    }} />
                    <BlueberryBranch size={80} style={{
                        position: 'absolute', bottom: '8%', right: '10%', opacity: 0.15, transform: 'rotate(-20deg)',
                    }} />
                    <Blueberry size={18} style={{
                        position: 'absolute', bottom: '25%', left: '5%', opacity: 0.2,
                    }} rotate={-10} />

                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                        textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '1rem',
                    }}>
                        <Blueberry size={16} /> Mi historia
                    </div>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', marginBottom: '1.5rem', lineHeight: 1.15 }}>
                        No solo es comer bien,<br />
                        es crear un <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>hábito saludable</span>
                    </h2>
                    <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1rem' }}>
                        Soy Fabiola Narvaez, licenciada en nutrición con más de 8 años de experiencia
                        transformando la relación de mis pacientes con la comida.
                    </p>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                        Mi enfoque es simple: escuchar, entender y crear planes que realmente funcionen
                        para tu vida. Sin restricciones absurdas, sin culpas.
                    </p>
                    <Link to="/sobre-mi" className="btn" style={{
                        background: 'transparent', border: '2px solid var(--color-blueberry)',
                        color: 'var(--color-blueberry)', width: 'fit-content',
                    }}>
                        Conoce mi historia <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* ============================================ */}
            {/* ===== BLUEBERRY MARQUEE ==================== */}
            {/* ============================================ */}
            <section style={{
                padding: '2rem 0',
                background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                overflow: 'hidden', position: 'relative',
            }}>
                {/* Decorative blueberries on the marquee */}
                <Blueberry size={40} style={{ position: 'absolute', top: -10, left: '10%', opacity: 0.15 }} rotate={15} />
                <Blueberry size={30} style={{ position: 'absolute', bottom: -8, right: '15%', opacity: 0.12 }} rotate={-20} />
                <BlueberryCluster size={18} style={{ position: 'absolute', top: -5, right: '40%', opacity: 0.1 }} />

                <div style={{
                    display: 'flex', gap: '3rem', animation: 'marquee 20s linear infinite',
                    whiteSpace: 'nowrap',
                }}>
                    {Array(8).fill(null).map((_, i) => (
                        <span key={i} style={{
                            fontFamily: "'Playfair Display', serif", fontSize: '1.2rem',
                            color: 'rgba(255,255,255,0.5)', fontStyle: 'italic',
                            display: 'flex', alignItems: 'center', gap: '1rem',
                        }}>
                            🫐 nutrición · bienestar · salud · recetas · consultas · equilibrio
                        </span>
                    ))}
                </div>
            </section>

            {/* ============================================ */}
            {/* ===== FOOD GALLERY — blueberries galore ==== */}
            {/* ============================================ */}
            <section style={{ padding: '6rem 0', background: '#fff', position: 'relative', overflow: 'hidden' }}>
                {/* Lots of blueberry decorations */}
                <BlueberryCluster size={36} style={{ position: 'absolute', top: '3%', left: '3%', opacity: 0.15 }} />
                <BlueberryBranch size={110} style={{ position: 'absolute', top: '5%', right: '2%', opacity: 0.1, transform: 'rotate(15deg)' }} />
                <Blueberry size={55} style={{ position: 'absolute', bottom: '4%', right: '4%', opacity: 0.12 }} rotate={20} />
                <Blueberry size={25} style={{ position: 'absolute', bottom: '30%', left: '1%', opacity: 0.1 }} rotate={-15} />
                <BlueberryCluster size={20} style={{ position: 'absolute', top: '60%', right: '1%', opacity: 0.08 }} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <Blueberry size={16} /> Galería <Blueberry size={16} />
                        </div>
                        <h2>Comida que <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>nutre</span> y enamora</h2>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gridTemplateRows: '240px 240px',
                        gap: '1rem',
                    }}>
                        {[
                            { src: '/food-berries.jpeg', span: '1 / 3', rSpan: '1 / 2' },
                            { src: '/food-yogurt.jpeg', span: '3 / 4', rSpan: '1 / 2' },
                            { src: '/food-yogurt-2.jpeg', span: '4 / 5', rSpan: '1 / 3' },
                            { src: '/fabiola-food.jpeg', span: '1 / 2', rSpan: '2 / 3' },
                            { src: '/fabiola-promo.jpeg', span: '2 / 4', rSpan: '2 / 3' },
                        ].map((img, i) => (
                            <div key={i} style={{
                                gridColumn: img.span, gridRow: img.rSpan,
                                borderRadius: 16, overflow: 'hidden', position: 'relative',
                            }}>
                                <img src={img.src} alt="Comida saludable"
                                    style={{
                                        width: '100%', height: '100%', objectFit: 'cover',
                                        transition: 'transform 0.5s ease',
                                    }}
                                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                                    onError={(e) => {
                                        e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry-lighter), var(--color-berry-light))';
                                        e.target.style.display = 'none';
                                    }}
                                />
                                {/* Blueberry on each gallery item */}
                                <Blueberry size={20 + i * 3} style={{
                                    position: 'absolute', bottom: 8, right: 10, opacity: 0.5,
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
                                }} rotate={i * 20 - 30} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================ */}
            {/* ===== TESTIMONIALS — with berry touches ==== */}
            {/* ============================================ */}
            <section style={{ padding: '6rem 0', background: 'var(--color-cream)', position: 'relative', overflow: 'hidden' }}>
                {/* Blueberry decorations */}
                <BlueberryCluster size={32} style={{ position: 'absolute', top: '5%', right: '5%', opacity: 0.18 }} />
                <BlueberryBranch size={100} style={{ position: 'absolute', bottom: '5%', left: '3%', opacity: 0.1, transform: 'rotate(5deg)' }} />
                <Blueberry size={28} style={{ position: 'absolute', top: '55%', left: '2%', opacity: 0.12 }} rotate={-8} />
                <Blueberry size={22} style={{ position: 'absolute', bottom: '15%', right: '3%', opacity: 0.15 }} rotate={18} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <Blueberry size={14} /> Testimonios <Blueberry size={14} />
                        </div>
                        <h2>Lo que dicen mis <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>pacientes</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                        {testimonials.map((t, i) => (
                            <div key={i} style={{
                                background: '#fff', borderRadius: 24, padding: '2.5rem',
                                border: '1px solid var(--color-border-light)',
                                position: 'relative', overflow: 'hidden',
                            }}>
                                {/* Blueberry accent inside each testimonial card */}
                                <Blueberry size={45} style={{
                                    position: 'absolute', top: -8, right: -8, opacity: 0.08,
                                }} rotate={i * 25} />

                                <div style={{ display: 'flex', gap: '0.15rem', marginBottom: '1.25rem', color: 'var(--color-warm)' }}>
                                    {Array(5).fill(null).map((_, si) => <Star key={si} size={16} fill="currentColor" />)}
                                </div>
                                <p style={{
                                    fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--color-text-medium)',
                                    lineHeight: 1.7, marginBottom: '1.75rem',
                                }}>"{t.text}"</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{
                                        width: 44, height: 44, borderRadius: '50%',
                                        background: 'linear-gradient(135deg, var(--color-blueberry-light), var(--color-berry-light))',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#fff', fontWeight: 600, fontSize: '0.9rem',
                                        fontFamily: "'Playfair Display', serif",
                                    }}>{t.initials}</div>
                                    <strong style={{ fontSize: '0.9rem' }}>{t.name}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================ */}
            {/* ===== CTA — blueberry-filled final push ==== */}
            {/* ============================================ */}
            <section style={{
                display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                minHeight: isMobile ? 'auto' : 380, maxHeight: isMobile ? 'none' : 500,
            }}>
                <div style={{
                    background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                    display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    padding: '3.5rem', color: '#fff', position: 'relative', overflow: 'hidden',
                }}>
                    {/* Blueberry decorations on dark panel */}
                    <Blueberry size={70} style={{ position: 'absolute', top: -20, right: -10, opacity: 0.15 }} rotate={10} />
                    <BlueberryCluster size={28} style={{ position: 'absolute', bottom: '10%', right: '8%', opacity: 0.2 }} />
                    <Blueberry size={24} style={{ position: 'absolute', top: '60%', left: '5%', opacity: 0.12 }} rotate={-15} />
                    <BlueberryBranch size={80} style={{ position: 'absolute', bottom: -10, left: '20%', opacity: 0.08, transform: 'rotate(25deg)' }} />

                    <h2 style={{ color: '#fff', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', marginBottom: '1rem', lineHeight: 1.15 }}>
                        ¿Lista para transformar tu vida?
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 420 }}>
                        Da el primer paso hacia una alimentación que te haga sentir increíble.
                        Agenda tu primera consulta hoy.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link to="/agenda" className="btn btn-lg" style={{
                            background: '#fff', color: 'var(--color-blueberry)', fontWeight: 600,
                        }}>
                            <Calendar size={18} /> Agendar ahora
                        </Link>
                        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="btn btn-lg" style={{
                            background: 'transparent', border: '2px solid rgba(255,255,255,0.3)',
                            color: '#fff',
                        }}>
                            <Phone size={18} /> WhatsApp
                        </a>
                    </div>
                </div>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src="/food-berries.jpeg" alt="Alimentación saludable"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry-lighter), var(--color-berry-light))';
                        }}
                    />
                    {/* Blueberries on CTA photo */}
                    <BlueberryCluster size={22} style={{
                        position: 'absolute', top: '8%', right: '8%', opacity: 0.5,
                        animation: 'floatBadge 5s ease-in-out infinite',
                    }} />
                    <Blueberry size={30} style={{
                        position: 'absolute', bottom: '10%', left: '5%', opacity: 0.4,
                        animation: 'floatBadge 6s ease-in-out infinite 1.5s',
                    }} rotate={15} />
                </div>
            </section>
        </div>
    );
}
