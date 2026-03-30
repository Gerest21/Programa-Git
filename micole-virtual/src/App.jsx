import { useState } from 'react';
import StudentsPage from './pages/StudentsPage';
import TeachersPage from './pages/TeachersPage';
import GradesPage from './pages/GradesPage';

function App() {
  const [activePage, setActivePage] = useState('students');

  return (
    <div className="app-container">

      <nav className="navbar">
        <div class="nav-brand">🏫 MiCole Virtual</div>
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
          <button
            className={`nav-btn ${activePage === 'grades' ? 'active' : ''}`}
            onClick={() => setActivePage('grades')}
          >
            📝 Notas
          </button>
        </div>
      </nav>

      <main className="main-content">
        {activePage === 'students' && <StudentsPage />}
        {activePage === 'teachers' && <TeachersPage />}
        {activePage === 'grades' && <GradesPage />}
      </main>

    </div>
  );
}

export default App;