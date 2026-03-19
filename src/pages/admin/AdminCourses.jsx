import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

const demoCourses = [
    { id: 1, title: 'Alimentación Consciente', is_published: 1, price_cents: 49900, lesson_count: 3 },
    { id: 2, title: 'Meal Prep para Principiantes', is_published: 1, price_cents: 39900, lesson_count: 6 },
    { id: 3, title: 'Nutrición Deportiva', is_published: 0, price_cents: 59900, lesson_count: 0 },
];

export default function AdminCourses() {
    return (
        <div className="animate-fadeIn" style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--color-cream)' }}>
            <div className="container" style={{ padding: '2rem 1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Cursos</h1>
                        <p style={{ color: 'var(--color-text-light)', margin: 0 }}>Gestiona tus cursos y contenido.</p>
                    </div>
                    <Link to="/admin/cursos/nuevo" className="btn btn-primary">
                        <Plus size={18} /> Nuevo Curso
                    </Link>
                </div>

                <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--color-border-light)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                                {['Título', 'Estado', 'Precio', 'Lecciones', 'Acciones'].map(h => (
                                    <th key={h} style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {demoCourses.map(c => (
                                <tr key={c.id} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{c.title}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem', borderRadius: 50, fontSize: '0.75rem', fontWeight: 600,
                                            background: c.is_published ? 'var(--color-sage-light)' : 'var(--color-border-light)',
                                            color: c.is_published ? 'var(--color-sage)' : 'var(--color-text-muted)',
                                        }}>
                                            {c.is_published ? 'Publicado' : 'Borrador'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>${(c.price_cents / 100).toLocaleString('es-MX')}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>{c.lesson_count}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <Link to={`/admin/cursos/${c.id}/editar`} className="btn btn-ghost btn-sm"><Edit size={16} /></Link>
                                            <Link to={`/admin/cursos/${c.id}/lecciones`} className="btn btn-ghost btn-sm"><Eye size={16} /></Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
