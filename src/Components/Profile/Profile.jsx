import './Profile.css';

const Profile = ({ person }) => {
    return (
        <div className="profile-container">
            <div className="teacher-card">
                <img 
                    src={person.image} 
                    alt={`${person.surname} ${person.name}`} 
                    className="teacher-photo"
                />
                <div className="teacher-info">
                    <p className="info-label">Имя: {person.name}</p>
                    <p className="info-label">Фамилия: {person.surname}</p>
                    <p className="info-label">Отчество: {person.lastname}</p>
                    <p className="info-label">Опыт работы: {person.experience}</p>
                    <p className="info-label">Образование: {person.education}</p>
                </div>
            </div>
            
            <div className="courses-list">
                {person.courses.map(course => (
                    <div 
                        key={course.id}
                        className={`course-item ${!course.status ? 'course-closed' : ''}`}
                    >
                        <h3 className="course-name">{course.name}</h3>
                        <p className="course-description">{course.description}</p>
                        <p className="course-price">{course.price}$</p>
                        
                        {!course.status && (
                            <div className="closed-overlay">
                                Закрыт
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profile;