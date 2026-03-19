import { Link } from 'react-router-dom';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Heart, Award, Users, Leaf, ArrowRight, Sparkles, GraduationCap, Star } from 'lucide-react';

/* Blueberry SVG */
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

export default function SobreMiPage() {
    const isMobile = useMediaQuery(768);
    const timeline = [
        { year: '2018', title: 'Licenciatura en Nutrición', desc: 'Egresada con honores, apasionada por la nutrición clínica.' },
        { year: '2019', title: 'Primeros Pacientes', desc: 'Comencé con consultas individuales, enfocada en un trato humano.' },
        { year: '2021', title: 'Certificación en Alimentación Consciente', desc: 'Especialización en enfoque integral de nutrición.' },
        { year: '2023', title: 'Plataforma Digital', desc: 'Creé herramientas para llegar a más personas.' },
        { year: '2025', title: '+2,500 Pacientes', desc: 'Comunidad de mujeres que transformaron su relación con la comida.' },
    ];

    const values = [
        { icon: <Heart size={28} />, title: 'Empatía', desc: 'Me importas como persona, no solo como paciente.' },
        { icon: <Award size={28} />, title: 'Ciencia', desc: 'Cada plan respaldado por evidencia actualizada.' },
        { icon: <Users size={28} />, title: 'Comunidad', desc: 'Un espacio seguro de apoyo mutuo.' },
        { icon: <Leaf size={28} />, title: 'Sostenibilidad', desc: 'Cambios para toda la vida, no temporales.' },
    ];

    return (
        <div className="animate-fadeIn">
            {/* ===== HERO — Full bleed editorial ===== */}
            <section style={{
                minHeight: isMobile ? 'auto' : '50vh', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                paddingTop: 72, position: 'relative', overflow: 'hidden',
            }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src="/fabiola-portrait-2.jpeg" alt="Fabiola Narvaez"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', maxHeight: isMobile ? '50vh' : '70vh', minHeight: isMobile ? 280 : 350 }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.style.background = 'linear-gradient(135deg, var(--color-blueberry-lighter), var(--color-berry-light))';
                        }}
                    />
                    {/* Blueberries on photo */}
                    <BlueberryCluster size={22} style={{ position: 'absolute', top: '8%', right: '5%', opacity: 0.45, animation: 'floatBadge 5s ease-in-out infinite' }} />
                    <Blueberry size={24} style={{ position: 'absolute', bottom: '15%', left: '5%', opacity: 0.35, animation: 'floatBadge 6s ease-in-out infinite 1s' }} rotate={15} />
                    <div style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
                        background: 'linear-gradient(to top, rgba(74,63,107,0.2), transparent)',
                    }} />
                </div>

                <div style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    padding: 'clamp(2rem, 4vw, 4rem)', position: 'relative',
                    background: 'linear-gradient(180deg, var(--color-cream), var(--color-blueberry-lighter))',
                }}>
                    <BlueberryCluster size={26} style={{ position: 'absolute', top: '8%', right: '8%', opacity: 0.25 }} />
                    <Blueberry size={20} style={{ position: 'absolute', bottom: '12%', left: '5%', opacity: 0.18 }} rotate={-12} />

                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                        textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '1rem',
                    }}>
                        <Blueberry size={16} /> Conóceme
                    </div>
                    <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        Hola, soy <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>Fabiola</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1rem', maxWidth: 450 }}>
                        Nutrióloga y apasionada por ayudarte a descubrir que comer bien no tiene que ser complicado ni aburrido.
                    </p>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2rem', color: 'var(--color-text-light)', maxWidth: 450 }}>
                        Creo en la alimentación consciente: aprender a escuchar tu cuerpo, disfrutar cada comida y crear hábitos de por vida.
                    </p>

                    {/* Mini stats */}
                    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                        {[
                            { val: '2,500+', label: 'Pacientes' },
                            { val: '8+', label: 'Años' },
                            { val: '4.9', label: 'Rating' },
                        ].map((s, i) => (
                            <div key={i} style={{
                                background: 'rgba(74,63,107,0.06)', borderRadius: 16,
                                padding: '1rem 1.5rem', textAlign: 'center', minWidth: 90,
                            }}>
                                <div style={{
                                    fontFamily: "'Playfair Display', serif", fontSize: '1.4rem',
                                    fontWeight: 700, color: 'var(--color-blueberry)',
                                }}>{s.val}</div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--color-text-light)', marginTop: 2 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <Link to="/consulta" className="btn" style={{
                        background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                        color: '#fff', width: 'fit-content', boxShadow: '0 6px 25px rgba(74,63,107,0.3)',
                    }}>
                        Agenda tu consulta <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* ===== VALUES — Glassmorphism cards ===== */}
            <section style={{ padding: '6rem 0', background: '#fff', position: 'relative', overflow: 'hidden' }}>
                <Blueberry size={45} style={{ position: 'absolute', top: '5%', right: '4%', opacity: 0.12 }} rotate={-10} />
                <BlueberryCluster size={24} style={{ position: 'absolute', bottom: '8%', left: '3%', opacity: 0.1 }} />
                <Blueberry size={20} style={{ position: 'absolute', top: '50%', left: '2%', opacity: 0.08 }} rotate={20} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <Blueberry size={14} /> Filosofía <Blueberry size={14} />
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
                            Mis <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>valores</span>
                        </h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                        {values.map((v, i) => (
                            <div key={i} style={{
                                background: 'linear-gradient(145deg, rgba(74,63,107,0.03), rgba(74,63,107,0.08))',
                                borderRadius: 24, padding: '2.5rem 2rem', textAlign: 'center',
                                border: '1px solid rgba(74,63,107,0.08)',
                                transition: 'all 0.4s ease', cursor: 'default',
                                position: 'relative', overflow: 'hidden',
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-6px)';
                                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(74,63,107,0.12)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'none';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <Blueberry size={35} style={{ position: 'absolute', top: -6, right: -6, opacity: 0.08 }} rotate={i * 20} />
                                <div style={{
                                    width: 64, height: 64, borderRadius: 20, margin: '0 auto 1.25rem',
                                    background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                                }}>
                                    {v.icon}
                                </div>
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{v.title}</h3>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== TIMELINE — Modern vertical with blueberry dots ===== */}
            <section style={{
                padding: '6rem 0',
                background: 'linear-gradient(180deg, var(--color-cream), var(--color-blueberry-lighter))',
                position: 'relative', overflow: 'hidden',
            }}>
                <BlueberryCluster size={28} style={{ position: 'absolute', top: '5%', right: '6%', opacity: 0.2 }} />
                <Blueberry size={35} style={{ position: 'absolute', bottom: '8%', left: '5%', opacity: 0.15 }} rotate={-10} />
                <BlueberryCluster size={18} style={{ position: 'absolute', top: '60%', right: '3%', opacity: 0.1 }} />

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                            textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '0.75rem',
                        }}>
                            <GraduationCap size={16} /> Trayectoria
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
                            Mi <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>camino</span>
                        </h2>
                    </div>
                    <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative' }}>
                        {/* Center line */}
                        <div style={{
                            position: 'absolute', left: 24, top: 0, bottom: 0, width: 3,
                            background: 'linear-gradient(180deg, var(--color-blueberry-light), var(--color-blueberry-muted))',
                            borderRadius: 10, opacity: 0.3,
                        }} />

                        {timeline.map((item, i) => (
                            <div key={i} style={{
                                display: 'flex', gap: '2rem', marginBottom: '2.5rem',
                                position: 'relative', paddingLeft: '4rem',
                            }}>
                                {/* Blueberry dot */}
                                <div style={{ position: 'absolute', left: 8, top: 4 }}>
                                    <Blueberry size={34} />
                                </div>
                                <div style={{
                                    background: '#fff', borderRadius: 20, padding: '1.5rem 2rem',
                                    border: '1px solid rgba(74,63,107,0.08)',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                                    flex: 1, position: 'relative', overflow: 'hidden',
                                }}>
                                    <Blueberry size={25} style={{ position: 'absolute', top: -4, right: -4, opacity: 0.06 }} rotate={i * 15} />
                                    <span style={{
                                        display: 'inline-block', background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                                        color: '#fff', padding: '0.2rem 0.65rem', borderRadius: 8,
                                        fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem',
                                    }}>{item.year}</span>
                                    <h4 style={{ marginBottom: '0.3rem', fontSize: '1.05rem' }}>{item.title}</h4>
                                    <p style={{ fontSize: '0.88rem', margin: 0, color: 'var(--color-text-light)' }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA ===== */}
            <section style={{
                padding: '5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                color: '#fff',
            }}>
                <Blueberry size={60} style={{ position: 'absolute', top: -15, left: '10%', opacity: 0.1 }} rotate={10} />
                <BlueberryCluster size={24} style={{ position: 'absolute', bottom: '10%', right: '8%', opacity: 0.15 }} />
                <Blueberry size={30} style={{ position: 'absolute', top: '40%', right: '5%', opacity: 0.1 }} rotate={-20} />

                <div className="container">
                    <h2 style={{ color: '#fff', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', marginBottom: '1rem' }}>
                        ¿Lista para empezar?
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 500, margin: '0 auto 2rem', fontSize: '1.05rem' }}>
                        Agenda tu primera consulta y juntas crearemos tu plan ideal.
                    </p>
                    <Link to="/consulta" className="btn btn-lg" style={{
                        background: '#fff', color: 'var(--color-blueberry)', fontWeight: 600,
                    }}>
                        Agenda consulta <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
