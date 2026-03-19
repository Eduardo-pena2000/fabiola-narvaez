import { useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Mail, Phone, MapPin, Instagram, Send, Clock, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';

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

export default function ContactoPage() {
    const [sent, setSent] = useState(false);
    const isMobile = useMediaQuery(768);

    function handleSubmit(e) {
        e.preventDefault();
        setSent(true);
    }

    const contactInfo = [
        { icon: <Mail size={22} />, label: 'Email', value: 'contacto@fabiolanarvaez.com', href: 'mailto:contacto@fabiolanarvaez.com' },
        { icon: <Phone size={22} />, label: 'WhatsApp', value: '+52 XXX XXX XXXX', href: 'https://wa.me/' },
        { icon: <Instagram size={22} />, label: 'Instagram', value: '@fabiolanarvaez.nutricion', href: 'https://instagram.com' },
        { icon: <MapPin size={22} />, label: 'Ubicación', value: 'Ciudad de México, México' },
        { icon: <Clock size={22} />, label: 'Horario', value: 'Lunes a Viernes 9:00 - 18:00' },
    ];

    return (
        <div className="animate-fadeIn">
            {/* ===== HERO BANNER — Blueberry gradient ===== */}
            <section style={{
                paddingTop: 72, position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(160deg, var(--color-blueberry-lighter) 0%, var(--color-cream) 40%, var(--color-blueberry-lighter) 100%)',
            }}>
                {/* Decorative blueberries */}
                <BlueberryCluster size={28} style={{ position: 'absolute', top: '15%', right: '8%', opacity: 0.25, animation: 'floatBadge 5s ease-in-out infinite' }} />
                <Blueberry size={22} style={{ position: 'absolute', top: '40%', left: '5%', opacity: 0.2, animation: 'floatBadge 6s ease-in-out infinite 1s' }} rotate={12} />
                <Blueberry size={16} style={{ position: 'absolute', bottom: '20%', right: '15%', opacity: 0.15 }} rotate={-15} />
                <BlueberryCluster size={18} style={{ position: 'absolute', bottom: '10%', left: '10%', opacity: 0.12 }} />

                <div className="container" style={{ padding: '5rem 0 4rem', textAlign: 'center' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em',
                        textTransform: 'uppercase', color: 'var(--color-blueberry-light)', marginBottom: '1rem',
                    }}>
                        <Blueberry size={16} /> Contacto <Blueberry size={16} />
                    </div>
                    <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>Hablemos</span> 💜
                    </h1>
                    <p style={{ fontSize: '1.1rem', maxWidth: 500, margin: '0 auto', color: 'var(--color-text-medium)' }}>
                        ¿Tienes preguntas? Me encantaría saber de ti. Escríbeme y te respondo lo antes posible.
                    </p>
                </div>
            </section>

            {/* ===== MAIN CONTENT — Cards layout ===== */}
            <section style={{ padding: '5rem 0', background: '#fff', position: 'relative', overflow: 'hidden' }}>
                <Blueberry size={50} style={{ position: 'absolute', top: '4%', right: '3%', opacity: 0.1 }} rotate={-12} />
                <BlueberryCluster size={22} style={{ position: 'absolute', bottom: '6%', left: '2%', opacity: 0.08 }} />

                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '2rem' : '3rem', alignItems: 'start' }}>
                        {/* LEFT — Contact cards */}
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
                                Información de <span style={{ color: 'var(--color-blueberry)', fontStyle: 'italic' }}>contacto</span>
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                                {contactInfo.map((item, i) => (
                                    <div key={i} style={{
                                        display: 'flex', alignItems: 'center', gap: '1rem',
                                        background: 'linear-gradient(135deg, rgba(74,63,107,0.03), rgba(74,63,107,0.07))',
                                        borderRadius: 18, padding: '1.25rem 1.5rem',
                                        border: '1px solid rgba(74,63,107,0.06)',
                                        transition: 'all 0.3s ease', cursor: item.href ? 'pointer' : 'default',
                                        position: 'relative', overflow: 'hidden',
                                    }}
                                        onClick={() => item.href && window.open(item.href, '_blank')}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateX(6px)';
                                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(74,63,107,0.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'none';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}
                                    >
                                        <Blueberry size={20} style={{ position: 'absolute', top: -5, right: -5, opacity: 0.06 }} rotate={i * 20} />
                                        <div style={{
                                            width: 50, height: 50, borderRadius: 16,
                                            background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: '#fff', flexShrink: 0,
                                        }}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
                                            <span style={{ fontWeight: 500, color: 'var(--color-text-dark)', fontSize: '0.95rem' }}>{item.value}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Quick action cards */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" style={{
                                    textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center',
                                    gap: '0.75rem', padding: '1.5rem', borderRadius: 20,
                                    background: 'linear-gradient(135deg, #25D366, #128C7E)',
                                    color: '#fff', textAlign: 'center',
                                    transition: 'transform 0.3s', position: 'relative', overflow: 'hidden',
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
                                >
                                    <Phone size={28} />
                                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>WhatsApp directo</span>
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{
                                    textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center',
                                    gap: '0.75rem', padding: '1.5rem', borderRadius: 20,
                                    background: 'linear-gradient(135deg, #833AB4, #C13584, #E1306C)',
                                    color: '#fff', textAlign: 'center',
                                    transition: 'transform 0.3s', position: 'relative', overflow: 'hidden',
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
                                >
                                    <Instagram size={28} />
                                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Sígueme en IG</span>
                                </a>
                            </div>
                        </div>

                        {/* RIGHT — Form with glassmorphism */}
                        <div style={{
                            background: 'linear-gradient(145deg, rgba(74,63,107,0.02), rgba(74,63,107,0.06))',
                            borderRadius: 28, padding: '2.5rem',
                            border: '1px solid rgba(74,63,107,0.08)',
                            boxShadow: '0 10px 50px rgba(74,63,107,0.06)',
                            position: 'relative', overflow: 'hidden',
                        }}>
                            <BlueberryCluster size={24} style={{ position: 'absolute', top: -8, right: -5, opacity: 0.1 }} />
                            <Blueberry size={18} style={{ position: 'absolute', bottom: '5%', left: '3%', opacity: 0.08 }} rotate={-12} />

                            {sent ? (
                                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                                    <div style={{
                                        width: 80, height: 80, borderRadius: '50%', margin: '0 auto 1.5rem',
                                        background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <MessageCircle size={36} style={{ color: '#fff' }} />
                                    </div>
                                    <h3 style={{ marginBottom: '0.75rem', fontSize: '1.5rem' }}>¡Mensaje enviado! 🫐</h3>
                                    <p style={{ color: 'var(--color-text-light)', maxWidth: 350, margin: '0 auto' }}>
                                        Te responderé lo antes posible. ¡Gracias por escribirme!
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.5rem' }}>
                                        <Blueberry size={20} />
                                        <h3 style={{ margin: 0, fontSize: '1.3rem' }}>Envíame un mensaje</h3>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Nombre</label>
                                            <input className="form-input" placeholder="Tu nombre" required
                                                style={{ borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)', background: '#fff' }} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Email</label>
                                            <input className="form-input" type="email" placeholder="tu@email.com" required
                                                style={{ borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)', background: '#fff' }} />
                                        </div>
                                    </div>

                                    <div style={{ marginBottom: '1rem' }}>
                                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Asunto</label>
                                        <input className="form-input" placeholder="¿En qué te puedo ayudar?" required
                                            style={{ borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)', background: '#fff' }} />
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Mensaje</label>
                                        <textarea className="form-input" placeholder="Cuéntame más..." rows={5} required
                                            style={{ borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)', background: '#fff', resize: 'vertical' }} />
                                    </div>

                                    <button type="submit" className="btn btn-lg" style={{
                                        width: '100%',
                                        background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                                        color: '#fff', boxShadow: '0 6px 25px rgba(74,63,107,0.25)',
                                        borderRadius: 16, fontSize: '1rem',
                                    }}>
                                        Enviar Mensaje <Send size={18} />
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
