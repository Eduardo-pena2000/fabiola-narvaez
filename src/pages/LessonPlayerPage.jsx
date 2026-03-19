import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Play, CheckCircle, Download, BookOpen } from 'lucide-react';

const demoLessons = [
    { id: 1, title: 'Introducción a la Alimentación Consciente', completed: true },
    { id: 2, title: 'Escucha las Señales de tu Cuerpo', completed: true },
    { id: 3, title: 'Plan Semanal Sin Restricciones', completed: false },
];

export default function LessonPlayerPage() {
    const { courseId, lessonId } = useParams();
    const currentLesson = demoLessons.find(l => l.id === parseInt(lessonId)) || demoLessons[0];
    const currentIndex = demoLessons.findIndex(l => l.id === parseInt(lessonId));

    return (
        <div className="animate-fadeIn" style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--color-cream)' }}>
            <div className="container" style={{ maxWidth: 1000, padding: '2rem 1.5rem' }}>
                <Link to="/mis-cursos" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-light)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                    <ArrowLeft size={16} /> Volver a mis cursos
                </Link>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
                    {/* Video Player */}
                    <div>
                        <div style={{
                            aspectRatio: '16/9', background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                            borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: '1.5rem', position: 'relative', overflow: 'hidden',
                        }}>
                            <div style={{ textAlign: 'center', color: '#fff' }}>
                                <Play size={56} style={{ opacity: 0.6, marginBottom: '1rem' }} />
                                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                                    El video se reproducirá aquí
                                </p>
                            </div>
                        </div>
                        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{currentLesson.title}</h2>
                        <p style={{ fontSize: '0.92rem' }}>
                            Contenido de la lección. Aquí encontrarás material de estudio, ejercicios prácticos y recursos complementarios.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                            <button className="btn btn-primary btn-sm">
                                <CheckCircle size={16} /> Marcar como completada
                            </button>
                            <button className="btn btn-secondary btn-sm">
                                <Download size={16} /> Descargar material
                            </button>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div style={{
                        background: '#fff', borderRadius: 20, padding: '1.5rem',
                        border: '1px solid var(--color-border-light)', height: 'fit-content',
                        position: 'sticky', top: '5.5rem',
                    }}>
                        <h4 style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>Contenido del curso</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {demoLessons.map((lesson, i) => (
                                <Link key={lesson.id} to={`/clase/${courseId}/${lesson.id}`}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                                        padding: '0.75rem', borderRadius: 10, fontSize: '0.85rem',
                                        background: lesson.id === parseInt(lessonId) ? 'var(--color-primary-lighter)' : 'transparent',
                                        color: lesson.id === parseInt(lessonId) ? 'var(--color-primary-dark)' : 'var(--color-text-medium)',
                                        fontWeight: lesson.id === parseInt(lessonId) ? 600 : 400,
                                        transition: 'all 0.2s ease',
                                    }}>
                                    {lesson.completed ? (
                                        <CheckCircle size={16} style={{ color: 'var(--color-sage)', flexShrink: 0 }} />
                                    ) : (
                                        <div style={{
                                            width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--color-border)',
                                            flexShrink: 0,
                                        }} />
                                    )}
                                    <span style={{ flex: 1 }}>{lesson.title}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
