import { Link } from 'react-router-dom';
import { Crown, CheckCircle, Star, ArrowRight, Gift, Zap, Heart, MessageCircle } from 'lucide-react';

export default function ProgramaVipPage() {
    const benefits = [
        { icon: <Zap size={22} />, title: 'Acceso Total', desc: 'Todos los cursos de la plataforma incluidos sin costo adicional.' },
        { icon: <MessageCircle size={22} />, title: 'Soporte Diario', desc: 'Chat directo conmigo por WhatsApp para resolver cualquier duda.' },
        { icon: <Heart size={22} />, title: 'Coaching Personal', desc: 'Sesiones quincenales de coaching nutricional y emocional.' },
        { icon: <Gift size={22} />, title: 'Recetarios Exclusivos', desc: 'Acceso a recetarios premium que no están disponibles al público.' },
    ];

    const includes = [
        '6 consultas en 3 meses', 'Todos los cursos incluidos', 'Soporte diario por WhatsApp',
        'Plan de alimentación personalizado', 'Plan de ejercicio complementario', 'Recetarios exclusivos',
        'Sesiones de coaching quincenal', 'Grupo VIP privado', 'Prioridad en agenda',
        'Certificados de cursos', 'Acceso anticipado a nuevos cursos', 'Descuentos en futuros programas',
    ];

    return (
        <div className="animate-fadeIn">
            <div className="page-header" style={{ background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary-darker))' }}>
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <Crown size={40} style={{ color: 'var(--color-warm-light)', marginBottom: '1rem' }} />
                    <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>Exclusivo</span>
                    <h1 style={{ color: '#fff' }}>Programa VIP</h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)' }}>La experiencia más completa y personalizada para tu transformación</p>
                </div>
            </div>

            {/* Benefits */}
            <section className="section">
                <div className="container">
                    <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
                        {benefits.map((b, i) => (
                            <div className="feature-card" key={i}>
                                <div className="feature-icon" style={{ background: 'var(--color-primary-lighter)', color: 'var(--color-primary-dark)' }}>
                                    {b.icon}
                                </div>
                                <h3>{b.title}</h3>
                                <p>{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What's included */}
            <section className="section section-alt">
                <div className="container" style={{ maxWidth: 700 }}>
                    <div className="section-header">
                        <h2>Todo lo que <span className="highlight">incluye</span></h2>
                    </div>
                    <div style={{
                        background: '#fff', borderRadius: 24, padding: '2.5rem',
                        border: '2px solid var(--color-primary)',
                        boxShadow: '0 10px 40px rgba(158,170,180,0.15)',
                    }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
                            {includes.map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                    <CheckCircle size={18} style={{ color: 'var(--color-sage)', flexShrink: 0 }} />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ textAlign: 'center', borderTop: '1px solid var(--color-border-light)', paddingTop: '2rem' }}>
                            <div style={{ fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                                $5,500 MXN
                            </div>
                            <p style={{ fontSize: '0.85rem', margin: '0.5rem 0 1.5rem' }}>Programa de 3 meses • Pago único</p>
                            <Link to="/consulta" className="btn btn-primary btn-lg">
                                Quiero ser VIP <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
