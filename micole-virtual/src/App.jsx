import { useState } from 'react';
import StudentsPage from './pages/StudentsPage';
import TeachersPage from './pages/TeachersPage';

function App() {
  const [activePage, setActivePage] = useState('students');

  return (
    <div className="app-container">
      
      <nav className="navbar">
        <div className="nav-brand">🏫 MiCole Virtual</div>
        <div className="nav-links">
          <button
            className={`nav-btn ${activePage === 'students' ? 'active' : ''}`}
            onClick={() => setActivePage('students')}
          >
            👨‍🎓 Estudiantes
          </button>
          <button
            className={`nav-btn ${activePage === 'teachers' ? 'active' : ''}`}
            onClick={() => setActivePage('teachers')}
          >
            👨‍🏫 Docentes
          </button>
        </div>
      </nav>

      <main className="main-content">
        {activePage === 'students' && <StudentsPage />}
        {activePage === 'teachers' && <TeachersPage />}
      </main>

    </div>
  );
}

export default App;