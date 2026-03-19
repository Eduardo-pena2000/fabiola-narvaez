import { Link } from 'react-router-dom';
import { BookOpen, Play, CheckCircle } from 'lucide-react';

const demoEnrolled = [
    {
        id: 1, title: 'Alimentación Consciente', progress: 66,
        lessons: [
            { id: 1, title: 'Introducción', completed: true },
            { id: 2, title: 'Señales de tu Cuerpo', completed: true },
            { id: 3, title: 'Plan Semanal', completed: false },
        ]
    },
];

export default function MyCoursesPage() {
    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Mi aprendizaje</span>
                    <h1>Mis Cursos</h1>
                    <p>Continúa donde lo dejaste</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {demoEnrolled.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {demoEnrolled.map(course => (
                                <div key={course.id} style={{
                                    background: '#fff', borderRadius: 24, padding: '2rem',
                                    border: '1px solid var(--color-border-light)',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                        <div>
                                            <h3 style={{ marginBottom: '0.25rem' }}>{course.title}</h3>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>{course.progress}% completado</span>
                                        </div>
                                        <div style={{
                                            width: 56, height: 56, borderRadius: '50%',
                                            background: `conic-gradient(var(--color-sage) ${course.progress}%, var(--color-border-light) 0)`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <div style={{
                                                width: 44, height: 44, borderRadius: '50%', background: '#fff',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-sage)'
                                            }}>
                                                {course.progress}%
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress bar */}
                                    <div style={{ height: 6, background: 'var(--color-border-light)', borderRadius: 3, marginBottom: '1.5rem' }}>
                                        <div style={{ width: `${course.progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-sage), var(--color-sage-light))', borderRadius: 3, transition: 'width 0.5s ease' }} />
                                    </div>

                                    {/* Lessons */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        {course.lessons.map(lesson => (
                                            <div key={lesson.id} style={{
                                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                                padding: '0.85rem 1rem', borderRadius: 12,
                                                background: lesson.completed ? 'var(--color-sage-light)20' : 'var(--color-cream)',
                                            }}>
                                                {lesson.completed ? (
                                                    <CheckCircle size={18} style={{ color: 'var(--color-sage)', flexShrink: 0 }} />
                                                ) : (
                                                    <Play size={18} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                                                )}
                                                <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: lesson.completed ? 400 : 500 }}>{lesson.title}</span>
                                                <Link to={`/clase/${course.id}/${lesson.id}`} className="btn btn-ghost btn-sm" style={{ fontSize: '0.8rem' }}>
                                                    {lesson.completed ? 'Repasar' : 'Continuar'}
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-light)' }}>
                            <BookOpen size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                            <h3>Aún no tienes cursos</h3>
                            <p style={{ marginBottom: '1.5rem' }}>Explora nuestro catálogo y comienza tu transformación.</p>
                            <Link to="/cursos" className="btn btn-primary">Ver Cursos</Link>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
