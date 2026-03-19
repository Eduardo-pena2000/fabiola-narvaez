import { useState } from 'react';
import { Calendar, CheckCircle, ArrowRight, Star, Clock, Video, MessageCircle, Shield, Sparkles } from 'lucide-react';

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

export default function ConsultaPage() {
    const [hoveredPkg, setHoveredPkg] = useState(null);

    const packages = [
        {
            name: 'Consulta Individual',
            price: '$1,200',
            unit: 'MXN',
            desc: 'Sesión única de evaluación completa con plan de alimentación personalizado.',
            features: ['Evaluación nutricional completa', 'Plan de alimentación personalizado', 'Lista de compras', 'Recetario básico'],
            icon: <Calendar size={24} />,
            gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
            popular: false,
        },
        {
            name: 'Programa 3 Meses',
            price: '$3,200',
            unit: 'MXN',
            desc: 'Seguimiento completo con consultas mensuales y soporte continuo.',
            features: ['3 consultas mensuales', 'Plan ajustable cada mes', 'Seguimiento por WhatsApp', 'Acceso a grupo privado', 'Recetario completo'],
            icon: <Star size={24} />,
            gradient: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
            popular: true,
        },
        {
            name: 'Programa VIP',
            price: '$5,500',
            unit: 'MXN',
            desc: 'La experiencia más completa y personalizada para resultados óptimos.',
            features: ['6 consultas en 3 meses', 'Soporte diario por WhatsApp', 'Plan de ejercicio incluido', 'Sesiones de coaching', 'Prioridad en agenda'],
            icon: <Sparkles size={24} />,
            gradient: 'linear-gradient(135deg, var(--color-berry), #352D5E)',
            popular: false,
        },
    ];

    const processSteps = [
        { num: '01', icon: <MessageCircle size={22} />, title: 'Agenda tu cita', desc: 'Elige el horario que mejor te funcione.' },
        { num: '02', icon: <Video size={22} />, title: 'Consulta', desc: 'Sesión presencial o en línea de 60 min.' },
        { num: '03', icon: <Shield size={22} />, title: 'Tu plan', desc: 'Plan adaptado a tu estilo de vida.' },
        { num: '04', icon: <Clock size={22} />, title: 'Seguimiento', desc: 'Acompañamiento continuo.' },
    ];

    return (
        <div className="animate-fadeIn">
            {/* ===== HERO ===== */}
            <section style={{
                paddingTop: 72, position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(160deg, var(--color-blueberry-lighter) 0%, var(--color-cream) 50%, var(--color-blueberry-lighter) 100%)',
            }}>
                <BlueberryCluster size={26} style={{ position: 'absolute', top: '12%', right: '6%', opacity: 0.2 }} />
                <Blueberry size={20} style={{ position: 'absolute', top: '40%', left: '5%', opacity: 0.15 }} rotate={12} />

                <div className="container" style={{ padding: '5rem 0 4rem', textAlign: 'center' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                        textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '1rem',
                    }}>
                        <Blueberry size={16} /> Servicios <Blueberry size={16} />
                    </div>
                    <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', marginBottom: '1rem' }}>
                        Atención <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>Personalizada</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', maxWidth: '520px', margin: '0 auto 2rem', color: 'var(--color-text-medium)' }}>
                        Agenda una consulta conmigo y comienza tu transformación nutricional
                    </p>
                    <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="btn btn-lg" style={{
                        background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                        color: '#fff', boxShadow: '0 6px 25px rgba(74,63,107,0.3)',
                    }}>
                        Agendar ahora <ArrowRight size={18} />
                    </a>
                </div>
            </section>

            {/* ===== PROCESS STEPS ===== */}
            <section style={{ padding: '5rem 0', background: '#fff', position: 'relative', overflow: 'hidden' }}>
                <Blueberry size={35} style={{ position: 'absolute', top: '5%', right: '3%', opacity: 0.06 }} rotate={-10} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <Blueberry size={14} /> Proceso
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                            ¿Cómo <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>funciona</span>?
                        </h2>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '1.5rem',
                    }}>
                        {processSteps.map((step, i) => (
                            <div key={i} style={{
                                textAlign: 'center', padding: '2rem 1.25rem', borderRadius: 24,
                                background: 'linear-gradient(145deg, rgba(74,63,107,0.02), rgba(74,63,107,0.06))',
                                border: '1px solid rgba(74,63,107,0.06)', position: 'relative',
                                transition: 'all 0.3s ease',
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 35px rgba(74,63,107,0.1)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-blueberry-light)', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>{step.num}</div>
                                <div style={{
                                    width: 52, height: 52, borderRadius: 16, margin: '0 auto 1rem',
                                    background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                                }}>
                                    {step.icon}
                                </div>
                                <h4 style={{ fontSize: '0.95rem', marginBottom: '0.4rem' }}>{step.title}</h4>
                                <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--color-text-light)' }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PRICING — HORIZONTAL CARDS ===== */}
            <section style={{
                padding: '5rem 0',
                background: 'linear-gradient(180deg, var(--color-cream), var(--color-blueberry-lighter))',
                position: 'relative', overflow: 'hidden',
            }}>
                <BlueberryCluster size={24} style={{ position: 'absolute', top: '5%', right: '4%', opacity: 0.12 }} />
                <Blueberry size={30} style={{ position: 'absolute', bottom: '8%', left: '3%', opacity: 0.08 }} rotate={-12} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <Blueberry size={14} /> Planes <Blueberry size={14} />
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
                            Elige tu <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>programa</span>
                        </h2>
                    </div>

                    {/* HORIZONTAL / ROW PRICING CARDS */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '900px', margin: '0 auto' }}>
                        {packages.map((pkg, i) => (
                            <div key={i}
                                onMouseEnter={() => setHoveredPkg(i)}
                                onMouseLeave={() => setHoveredPkg(null)}
                                style={{
                                    display: 'flex', flexWrap: 'wrap', alignItems: 'center',
                                    gap: '1.5rem', padding: '1.75rem 2rem', borderRadius: 24,
                                    background: pkg.popular ? pkg.gradient : '#fff',
                                    color: pkg.popular ? '#fff' : 'var(--color-text-dark)',
                                    border: pkg.popular ? 'none' : '1px solid rgba(74,63,107,0.08)',
                                    position: 'relative', overflow: 'hidden',
                                    boxShadow: pkg.popular
                                        ? '0 16px 50px rgba(74,63,107,0.25)'
                                        : hoveredPkg === i
                                            ? '0 12px 40px rgba(74,63,107,0.12)'
                                            : '0 4px 20px rgba(0,0,0,0.04)',
                                    transform: hoveredPkg === i ? 'translateY(-3px)' : 'none',
                                    transition: 'all 0.35s ease',
                                }}
                            >
                                {/* Decorative berry */}
                                <Blueberry size={28} style={{ position: 'absolute', top: -6, right: -6, opacity: pkg.popular ? 0.12 : 0.05 }} rotate={i * 20} />

                                {/* Icon */}
                                <div style={{
                                    width: 56, height: 56, borderRadius: 18, flexShrink: 0,
                                    background: pkg.popular ? 'rgba(255,255,255,0.18)' : pkg.gradient,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#fff',
                                }}>
                                    {pkg.icon}
                                </div>

                                {/* Info */}
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                                        <h3 style={{
                                            fontSize: '1.15rem', margin: 0,
                                            color: pkg.popular ? '#fff' : 'var(--color-text-dark)',
                                        }}>{pkg.name}</h3>
                                        {pkg.popular && (
                                            <span style={{
                                                background: 'rgba(255,255,255,0.2)', padding: '0.15rem 0.6rem',
                                                borderRadius: 50, fontSize: '0.65rem', fontWeight: 600,
                                            }}>
                                                ⭐ Popular
                                            </span>
                                        )}
                                    </div>
                                    <p style={{
                                        fontSize: '0.82rem', margin: 0,
                                        color: pkg.popular ? 'rgba(255,255,255,0.7)' : 'var(--color-text-light)',
                                    }}>{pkg.desc}</p>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1rem', marginTop: '0.5rem' }}>
                                        {pkg.features.slice(0, 3).map((f, fi) => (
                                            <span key={fi} style={{
                                                display: 'flex', alignItems: 'center', gap: '0.3rem',
                                                fontSize: '0.75rem',
                                                color: pkg.popular ? 'rgba(255,255,255,0.8)' : 'var(--color-text-medium)',
                                            }}>
                                                <CheckCircle size={12} style={{ color: pkg.popular ? 'rgba(255,255,255,0.5)' : 'var(--color-blueberry-light)' }} /> {f}
                                            </span>
                                        ))}
                                        {pkg.features.length > 3 && (
                                            <span style={{
                                                fontSize: '0.7rem',
                                                color: pkg.popular ? 'rgba(255,255,255,0.5)' : 'var(--color-text-muted)',
                                            }}>+{pkg.features.length - 3} más</span>
                                        )}
                                    </div>
                                </div>

                                {/* Price + CTA */}
                                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                                    <div style={{
                                        fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700,
                                        color: pkg.popular ? '#fff' : 'var(--color-blueberry)',
                                        lineHeight: 1,
                                    }}>{pkg.price}</div>
                                    <div style={{
                                        fontSize: '0.75rem', marginBottom: '0.75rem',
                                        color: pkg.popular ? 'rgba(255,255,255,0.6)' : 'var(--color-text-light)',
                                    }}>{pkg.unit}</div>
                                    <button className="btn" style={{
                                        background: pkg.popular
                                            ? '#fff'
                                            : pkg.gradient,
                                        color: pkg.popular ? 'var(--color-blueberry)' : '#fff',
                                        borderRadius: 14, fontSize: '0.85rem', padding: '0.6rem 1.5rem',
                                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                    }}>
                                        Agendar <Calendar size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
