import { useState } from 'react';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import Profile from './Components/Profile/Profile';
import './App.css';

// Данные преподавателей и курсов
const persons = [
    {
        id: 1,
        surname: "Kursachev",
        name: "Maxim",
        lastname: "Pavlovich",
        experience: 15,
        education: "IT",
        image: '/cat1.jpg',
        courses: [{
            id: 31,
            name: "IT startup",
            price: 1999,
            description: "For a young company or project created to implement an innovative idea, product or service with high potential for rapid scaling",
            status: true
        },
        {
            id: 412,
            name: "Advanced Project Management",
            price: 1499,
            description: "Master modern project management methodologies, team leadership, and agile practices for IT projects",
            status: true
        },
        {
            id: 1131,
            name: "Cloud Architecture Design",
            price: 2799,
            description: "Learn to design scalable cloud solutions, microservices architecture, and deployment strategies on AWS",
            status: false
        }
        ]
    },
    {
        id: 2,
        surname: "Sokolova",
        name: "Anastasia",
        lastname: "Igorevna",
        experience: 6,
        education: "Data Science",
        image: '/cat2.jpg',
        courses: [{
            id: 222,
            name: "Python for Data Analysis",
            price: 1799,
            description: "Comprehensive introduction to data manipulation, visualization, and analysis using Python libraries",
            status: true
        },
        {
            id: 111,
            name: "Deep Learning Fundamentals",
            price: 2999,
            description: "Neural networks, deep learning architectures, and practical implementation with TensorFlow",
            status: true
        },
        {
            id: 333,
            name: "Big Data Engineering",
            price: 3499,
            description: "Processing large datasets with Spark, Hadoop, and modern big data technologies",
            status: false
        }
        ]
    },
    {
        id: 3,
        surname: "Volodin",
        name: "Kirill",
        lastname: "Andreevich",
        experience: 10,
        education: "Information Security",
        image: '/cat3.jpg',
        courses: [{
            id: 99,
            name: "Network Security Essentials",
            price: 1599,
            description: "Fundamentals of network protection, firewalls, VPNs, and intrusion detection systems",
            status: true
        },
        {
            id: 8,
            name: "Penetration Testing Mastery",
            price: 2899,
            description: "Advanced techniques for ethical hacking, vulnerability exploitation, and security auditing",
            status: false
        },
        {
            id: 5,
            name: "Cloud Security & Compliance",
            price: 2199,
            description: "Securing cloud infrastructure, identity management, and compliance standards (GDPR, ISO 27001)",
            status: true
        }
        ]
    }
];

function App() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const handleNext = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex < persons.length - 1 ? prevIndex + 1 : 0
        );
    };
    const handlePrev = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex > 0 ? prevIndex - 1 : persons.length - 1
        );
    };

    return (
        <div className="app">
            <Header />
            <main className="main">
                <h2 className="main-title">Преподаватели и курсы</h2>
                <Profile person={persons[currentIndex]} />
                <div className="slider-controls">
                    <button 
                    className="slider-btn" 
                    onClick={handlePrev}>
                        Предыдущий
                    </button>
                    <div className="slider-indicator">
                        {currentIndex + 1} / {persons.length}
                    </div>
                    
                    <button 
                        className="slider-btn" 
                        onClick={handleNext}>
                        Следующий
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;