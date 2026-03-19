import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/api';
import { BookOpen, Clock } from 'lucide-react';

export default function CourseCard({ course }) {
    return (
        <div className="course-card">
            <div className="course-card-image">
                {course.thumbnail ? (
                    <img src={course.thumbnail} alt={course.title} />
                ) : (
                    <div style={{
                        width: '100%', height: '100%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light))',
                        color: '#fff', fontSize: '2.5rem'
                    }}>
                        <BookOpen size={48} />
                    </div>
                )}
                {course.lesson_count && (
                    <span className="course-card-badge">
                        <Clock size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
                        {course.lesson_count} lecciones
                    </span>
                )}
            </div>
            <div className="course-card-body">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-card-footer">
                    <span className="course-price">{formatPrice(course.price_cents, course.currency || 'mxn')}</span>
                    <Link to={`/curso/${course.id || course.slug}`} className="btn btn-primary btn-sm">
                        Ver curso
                    </Link>
                </div>
            </div>
        </div>
    );
}
