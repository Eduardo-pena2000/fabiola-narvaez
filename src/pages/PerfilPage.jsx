import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, BookOpen, Settings } from 'lucide-react';

export default function PerfilPage() {
    const { user } = useAuth();

    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Tu cuenta</span>
                    <h1>Mi Perfil</h1>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: 600 }}>
                    <div style={{
                        background: '#fff', borderRadius: 24, padding: '2.5rem',
                        border: '1px solid var(--color-border-light)',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.04)'
                    }}>
                        {/* Avatar */}
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{
                                width: 80, height: 80, borderRadius: '50%',
                                background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 1rem', color: '#fff', fontSize: '2rem',
                                fontFamily: "'Playfair Display', serif", fontWeight: 600,
                            }}>
                                {user?.name?.[0] || 'U'}
                            </div>
                            <h3>{user?.name || 'Usuario'}</h3>
                            <p style={{ fontSize: '0.85rem', margin: 0 }}>{user?.email || 'usuario@email.com'}</p>
                        </div>

                        {/* Info */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { icon: <User size={18} />, label: 'Nombre', value: user?.name || 'Usuario' },
                                { icon: <Mail size={18} />, label: 'Email', value: user?.email || 'usuario@email.com' },
                                { icon: <BookOpen size={18} />, label: 'Rol', value: user?.role === 'admin' ? 'Administrador' : 'Estudiante' },
                            ].map((item, i) => (
                                <div key={i} style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '1rem 1.25rem', background: 'var(--color-cream)',
                                    borderRadius: 14,
                                }}>
                                    <div style={{ color: 'var(--color-primary)' }}>{item.icon}</div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>{item.label}</div>
                                        <div style={{ fontWeight: 500 }}>{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
