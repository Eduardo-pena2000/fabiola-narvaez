import { Link } from 'react-router-dom';
import { Clock, ChevronRight, Tag } from 'lucide-react';

const posts = [
    {
        id: 1, title: '5 Desayunos Nutritivos en 10 Minutos',
        excerpt: 'Recetas rápidas y deliciosas para comenzar el día con energía sin pasar horas en la cocina. Ideales para mujeres ocupadas.',
        tag: 'Recetas', date: '20 Feb 2026', readTime: '5 min',
    },
    {
        id: 2, title: '¿Por qué fallan las dietas restrictivas?',
        excerpt: 'La ciencia detrás del efecto rebote y cómo la alimentación consciente rompe ese ciclo de una vez por todas.',
        tag: 'Nutrición', date: '15 Feb 2026', readTime: '8 min',
    },
    {
        id: 3, title: 'Guía para leer etiquetas nutricionales',
        excerpt: 'Aprende a interpretar lo que realmente contienen los alimentos que compras en el supermercado.',
        tag: 'Educación', date: '10 Feb 2026', readTime: '6 min',
    },
    {
        id: 4, title: 'El poder del ayuno intermitente',
        excerpt: '¿Es para todos? Analizamos los beneficios, riesgos y cómo implementarlo de forma segura.',
        tag: 'Nutrición', date: '5 Feb 2026', readTime: '10 min',
    },
    {
        id: 5, title: 'Snacks saludables para la oficina',
        excerpt: 'Opciones prácticas y nutritivas para mantener tu energía durante la jornada laboral.',
        tag: 'Recetas', date: '1 Feb 2026', readTime: '4 min',
    },
    {
        id: 6, title: 'Cómo manejar la ansiedad por comer',
        excerpt: 'Estrategias comprobadas para identificar y controlar el hambre emocional sin privarte de nada.',
        tag: 'Bienestar', date: '25 Ene 2026', readTime: '7 min',
    },
];

const colors = {
    Recetas: 'var(--color-sage)',
    Nutrición: 'var(--color-primary)',
    Educación: 'var(--color-accent)',
    Bienestar: 'var(--color-rose)',
};

export default function BlogPage() {
    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Blog</span>
                    <h1>Nutrición en cada palabra</h1>
                    <p>Artículos, consejos y recetas para una vida más saludable</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                        {posts.map((post) => (
                            <div className="card" key={post.id} style={{ cursor: 'pointer' }}>
                                <div style={{
                                    height: 180,
                                    background: `linear-gradient(135deg, ${colors[post.tag] || 'var(--color-primary)'}30, ${colors[post.tag] || 'var(--color-primary)'}15)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    position: 'relative',
                                }}>
                                    <span style={{
                                        background: 'rgba(255,255,255,0.95)', padding: '0.3rem 0.8rem',
                                        borderRadius: 50, fontSize: '0.75rem', fontWeight: 600,
                                        color: colors[post.tag] || 'var(--color-primary-dark)'
                                    }}>
                                        {post.tag}
                                    </span>
                                </div>
                                <div className="card-body">
                                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'var(--color-text-light)', marginBottom: '0.75rem' }}>
                                        <span>{post.date}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Clock size={12} /> {post.readTime}
                                        </span>
                                    </div>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{post.title}</h3>
                                    <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>{post.excerpt}</p>
                                    <span style={{ color: 'var(--color-primary-dark)', fontWeight: 500, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        Leer más <ChevronRight size={16} />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
