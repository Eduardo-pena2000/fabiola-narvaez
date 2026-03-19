import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import CourseCard from '../components/CourseCard';

// Demo courses for frontend-only mode
const demoCourses = [
    {
        id: 1, title: 'Alimentación Consciente', slug: 'alimentacion-consciente',
        description: 'Aprende a escuchar tu cuerpo, nutrir tu mente y transformar tu relación con la comida.',
        price_cents: 49900, currency: 'mxn', lesson_count: 8, is_published: 1,
    },
    {
        id: 2, title: 'Meal Prep para Principiantes', slug: 'meal-prep',
        description: 'Domina el arte de la preparación semanal de comidas saludables paso a paso.',
        price_cents: 39900, currency: 'mxn', lesson_count: 6, is_published: 1,
    },
    {
        id: 3, title: 'Nutrición Deportiva', slug: 'nutricion-deportiva',
        description: 'Optimiza tu rendimiento físico con la alimentación adecuada para cada tipo de ejercicio.',
        price_cents: 59900, currency: 'mxn', lesson_count: 10, is_published: 1,
    },
    {
        id: 4, title: 'Postres Saludables', slug: 'postres-saludables',
        description: 'Disfruta de dulces deliciosos sin culpas. Recetas sin azúcar refinada.',
        price_cents: 29900, currency: 'mxn', lesson_count: 5, is_published: 1,
    },
];

export default function CatalogPage() {
    const [courses, setCourses] = useState(demoCourses);
    const [search, setSearch] = useState('');

    const filtered = courses.filter(c =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Plataforma</span>
                    <h1>Nuestros Cursos</h1>
                    <p>Programas diseñados con amor y ciencia para transformar tu alimentación</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {/* Search */}
                    <div style={{
                        display: 'flex', gap: '1rem', marginBottom: '2.5rem',
                        maxWidth: 500, margin: '0 auto 2.5rem'
                    }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <Search size={18} style={{
                                position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
                                color: 'var(--color-text-muted)'
                            }} />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Buscar cursos..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={{ paddingLeft: '2.8rem' }}
                            />
                        </div>
                    </div>

                    {/* Courses Grid */}
                    {filtered.length > 0 ? (
                        <div className="courses-grid">
                            {filtered.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>
                            <p>No se encontraron cursos con "{search}"</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
