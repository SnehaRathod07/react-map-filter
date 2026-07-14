import { useState } from 'react';
import './App.css';

function App() {
  const [status, setStatus] = useState(true);

  const [courses, setCourses] = useState([
    { name: 'HTML & CSS', icon: 'ri-html5-line' },
    { name: 'JavaScript', icon: 'ri-code-s-line' },
    { name: 'React', icon: 'ri-reactjs-line' },
    { name: 'Python', icon: 'fab fa-python' },
    { name: 'Django', icon: 'ri-database-2-line' },
    { name: 'Machine Learning', icon: 'ri-brain-line' },
    { name: 'Data Science', icon: 'ri-bar-chart-line' },
    { name: 'Flutter', icon: 'ri-flutter-fill' },
    { name: 'Kotlin', icon: 'ri-kotlin-line' },
    { name: 'Cyber Security', icon: 'ri-shield-line' }
  ]);

  const [cards, setCards] = useState([
    {
      logoIcon: 'ri-reactjs-line',
      course: 'React JS',
      description: 'React is a JavaScript library for building dynamic and high-performing user interfaces.'
    },
    {
      logoIcon: 'fab fa-python',
      course: 'Python Programming',
      description: 'Python is a versatile high-level programming language widely used in data science, AI, and web development.'
    },
    {
      logoIcon: 'ri-flutter-fill',
      course: 'Flutter',
      description: 'Flutter is Google’s open-source UI toolkit for building natively compiled applications from a single codebase.'
    },
    {
      logoIcon: 'ri-brain-line',
      course: 'Machine Learning',
      description: 'Machine Learning enables systems to learn and improve from data without explicit programming.'
    },
    {
      logoIcon: 'fab fa-node-js',
      course: 'Node JS',
      description: 'Node.js is a JavaScript runtime built on Chrome’s V8 engine that executes code server-side.'
    },
    {
      logoIcon: 'ri-angularjs-line',
      course: 'Angular JS',
      description: 'AngularJS is a JavaScript-based framework for building dynamic single-page applications.'
    },
    {
      logoIcon: 'ri-database-2-line',
      course: 'MongoDB',
      description: 'MongoDB is a NoSQL database for handling large-scale data with flexibility and high performance.'
    },
    {
      logoIcon: 'ri-git-branch-line',
      course: 'Git & GitHub',
      description: 'Git is a version control system, and GitHub is a platform for collaborative code hosting and management.'
    },
    {
      logoIcon: 'ri-earth-line',
      course: 'Environmental Science',
      description: 'Study of the environment and solutions to environmental challenges.'
    },
    {
      logoIcon: 'ri-leaf-line',
      course: 'Botany',
      description: 'Explore plant biology, growth, and ecology.'
    },
    {
      logoIcon: 'ri-fire-line',
      course: 'Energy Studies',
      description: 'Learn about renewable and non-renewable energy sources.'
    }
  ]);

  const [students, setStudent] = useState([
    { fullName: 'Sneha Rathod', Department: 'Computer Science', CGPA: 9.25, mobileNo: 9876543210 },
    { fullName: 'Tanvi Patil', Department: 'Information Technology', CGPA: 8.90, mobileNo: 9988776655 },
    { fullName: 'Aarohi Deshmukh', Department: 'AI & DS', CGPA: 9.40, mobileNo: 9765432198 },
    { fullName: 'Mitali Jadhav', Department: 'Cyber Security', CGPA: 8.85, mobileNo: 9123456780 },
    { fullName: 'Riya Sharma', Department: 'Computer Science', CGPA: 9.10, mobileNo: 9871122334 },
    { fullName: 'Siddhant Kulkarni', Department: 'AI & DS', CGPA: 8.95, mobileNo: 9988771122 },
    { fullName: 'Harsh Patil', Department: 'Information Technology', CGPA: 9.30, mobileNo: 9122334455 },
    { fullName: 'Isha More', Department: 'Cyber Security', CGPA: 9.05, mobileNo: 9876655443 },
    { fullName: 'Meera Joshi', Department: 'Environmental Science', CGPA: 9.2, mobileNo: 9876541110 },
    { fullName: 'Aditya Singh', Department: 'Botany', CGPA: 8.9, mobileNo: 9988112233 },
    { fullName: 'Rohan Deshpande', Department: 'Hydrology', CGPA: 9.35, mobileNo: 9123445566 },
    { fullName: 'Pooja Kulkarni', Department: 'Energy Studies', CGPA: 9.45, mobileNo: 9876677889 }
  ]);

  const onButtonClick = () => {
    setStatus(!status);
  };

  return (
    <>
      <div className="container">
        <p>
          {status 
            ? 'Tip: Keep learning and growing every day!' 
            : 'Did you know? React allows building reusable UI components.'}
        </p>
        <button onClick={onButtonClick}>Toggle Info</button>
      </div>

      <div className="container1">
        <h2>Tools and Technologies</h2>
        <div className="flex-container">
          {courses.map((course, index) => (
            <p key={index}><i className={course.icon}></i> {course.name}</p>
          ))}
        </div>
      </div>

      <div className="list-container">
        <h2 className='title'>Courses Card</h2>
        <div className="card-container">
          {cards.map((card, index) => (
            <div className="card" key={index}>
              <div className="icon">
                <i className={card.logoIcon}></i>
              </div>
              <h2>{card.course}</h2>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="table-container">
        <h2 className='student-title'>Student List</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Sr.No</th>
                <th>Full Name</th>
                <th>Department</th>
                <th>CGPA</th>
                <th>Mobile No</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{student.fullName}</td>
                  <td>{student.Department}</td>
                  <td>{student.CGPA}</td>
                  <td>{student.mobileNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button 
        className="back-to-top" 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >↑ Top</button>
    </>
  );
}

export default App;
