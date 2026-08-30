import './CourseCard.css';

const CourseCard = ({ course }) => {
    return (
        <div className="course-card">
            <h3 className="course-title">{course.title}</h3>
            <p className="course-level">Уровень: {course.level}</p>
            <div className="course-footer">
                <span className="course-price">{course.price} руб</span>
                
                {course.sale && (
                    <span className="sale-badge">Скидка!</span>
                )}
            </div>
        </div>
    );
};

export default CourseCard;