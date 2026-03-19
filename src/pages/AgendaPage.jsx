import { Calendar, Clock, MapPin, Video, ArrowRight } from 'lucide-react';

export default function AgendaPage() {
    const slots = [
        { day: 'Lunes', times: ['9:00', '10:00', '11:00', '16:00', '17:00'] },
        { day: 'Martes', times: ['9:00', '10:00', '15:00', '16:00'] },
        { day: 'Miércoles', times: ['9:00', '11:00', '16:00', '17:00'] },
        { day: 'Jueves', times: ['10:00', '11:00', '15:00', '16:00', '17:00'] },
        { day: 'Viernes', times: ['9:00', '10:00', '11:00'] },
    ];

    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Agenda</span>
                    <h1>Agenda tu Cita</h1>
                    <p>Selecciona el horario que mejor se adapte a ti</p>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: 800 }}>
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginBottom: '3rem', flexWrap: 'wrap' }}>
                        {[
                            { icon: <Video size={18} />, label: 'En línea', desc: 'Zoom / Google Meet' },
                            { icon: <MapPin size={18} />, label: 'Presencial', desc: 'Consultorio CDMX' },
                            { icon: <Clock size={18} />, label: 'Duración', desc: '45-60 min' },
                        ].map((item, i) => (
                            <div key={i} style={{
                                background: '#fff', padding: '1.25rem 1.5rem', borderRadius: 16,
                                border: '1px solid var(--color-border-light)', textAlign: 'center',
                                minWidth: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
                            }}>
                                <div style={{ color: 'var(--color-primary)' }}>{item.icon}</div>
                                <strong style={{ fontSize: '0.9rem' }}>{item.label}</strong>
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>{item.desc}</span>
                            </div>
                        ))}
                    </div>

                    <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>Horarios disponibles esta semana</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
                        {slots.map((slot, i) => (
                            <div key={i}>
                                <div style={{
                                    textAlign: 'center', background: 'var(--color-primary)', color: '#fff',
                                    padding: '0.6rem', borderRadius: '12px 12px 0 0', fontWeight: 600, fontSize: '0.85rem'
                                }}>
                                    {slot.day}
                                </div>
                                <div style={{
                                    background: '#fff', borderRadius: '0 0 12px 12px',
                                    border: '1px solid var(--color-border-light)', borderTop: 'none',
                                    padding: '0.5rem',
                                }}>
                                    {slot.times.map((time, ti) => (
                                        <button key={ti} style={{
                                            display: 'block', width: '100%', padding: '0.5rem',
                                            border: '1px solid var(--color-border)', borderRadius: 8,
                                            background: '#fff', cursor: 'pointer', fontSize: '0.82rem',
                                            marginBottom: ti < slot.times.length - 1 ? '0.4rem' : 0,
                                            color: 'var(--color-text-medium)', fontFamily: "'Inter', sans-serif",
                                            transition: 'all 0.2s ease',
                                        }}
                                            onMouseEnter={e => { e.target.style.background = 'var(--color-primary-lighter)'; e.target.style.borderColor = 'var(--color-primary)'; }}
                                            onMouseLeave={e => { e.target.style.background = '#fff'; e.target.style.borderColor = 'var(--color-border)'; }}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                        <p style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                            ¿No encuentras un horario que funcione para ti?
                        </p>
                        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            Contáctame por WhatsApp <ArrowRight size={16} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
