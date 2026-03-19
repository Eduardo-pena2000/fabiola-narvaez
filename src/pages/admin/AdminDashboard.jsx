import { Link } from 'react-router-dom';
import { BarChart3, BookOpen, Users, DollarSign, TrendingUp, Eye } from 'lucide-react';

export default function AdminDashboard() {
    const stats = [
        { icon: <Users size={24} />, label: 'Usuarios', value: '2,543', change: '+12%', color: 'var(--color-primary)' },
        { icon: <BookOpen size={24} />, label: 'Cursos', value: '12', change: '+2', color: 'var(--color-sage)' },
        { icon: <DollarSign size={24} />, label: 'Ingresos', value: '$48,500', change: '+18%', color: 'var(--color-warm)' },
        { icon: <Eye size={24} />, label: 'Visitas', value: '8,721', change: '+25%', color: 'var(--color-accent)' },
    ];

    return (
        <div className="animate-fadeIn" style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--color-cream)' }}>
            <div className="container" style={{ padding: '2rem 1.5rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Panel Admin</h1>
                    <p style={{ color: 'var(--color-text-light)' }}>Bienvenida, Fabiola. Aquí tienes un resumen de tu plataforma.</p>
                </div>

                <div className="stats-row" style={{ marginBottom: '2rem' }}>
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-card" style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: 52, height: 52, borderRadius: 14, background: `${stat.color}15`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {stat.icon}
                            </div>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>{stat.label}</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{stat.value}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-sage)', fontWeight: 500 }}>{stat.change}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <Link to="/admin/cursos" style={{
                        background: '#fff', borderRadius: 20, padding: '2rem', textDecoration: 'none',
                        border: '1px solid var(--color-border-light)', transition: 'all 0.3s ease',
                    }}>
                        <BookOpen size={28} style={{ color: 'var(--color-primary)', marginBottom: '1rem' }} />
                        <h3>Gestionar Cursos</h3>
                        <p style={{ fontSize: '0.88rem' }}>Crear, editar y publicar tus cursos.</p>
                    </Link>
                    <div style={{
                        background: '#fff', borderRadius: 20, padding: '2rem',
                        border: '1px solid var(--color-border-light)',
                    }}>
                        <BarChart3 size={28} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
                        <h3>Reportes</h3>
                        <p style={{ fontSize: '0.88rem' }}>Estadísticas de ventas y usuarios.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
