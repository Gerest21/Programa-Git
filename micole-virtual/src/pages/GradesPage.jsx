import { useState, useEffect } from 'react';
import GradeForm from '../components/GradeForm';
import GradeList from '../components/GradeList';
import { gradeService } from '../services/gradeService';
import { studentService } from '../services/studentService';

function GradesPage() {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [gradeToEdit, setGradeToEdit] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setGrades(gradeService.getAll());
    setStudents(studentService.getAll());
  }, []);

  const notify = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 2500);
  };

  const handleSave = (formData) => {
    if (gradeToEdit) {
      gradeService.update(gradeToEdit.id, formData);
      notify(`✅ Nota de ${formData.studentNombre} actualizada`);
    } else {
      gradeService.create(formData);
      notify(`✅ Nota de ${formData.studentNombre} registrada`);
    }
    setGrades(gradeService.getAll());
    setGradeToEdit(null);
  };

  const handleDelete = (id) => {
    gradeService.remove(id);
    setGrades(gradeService.getAll());
    if (gradeToEdit?.id === id) setGradeToEdit(null);
    notify('🗑️ Nota eliminada');
  };

  const filteredGrades = grades.filter((g) =>
    g.studentNombre.toLowerCase().includes(search.toLowerCase()) ||
    g.materia.toLowerCase().includes(search.toLowerCase()) ||
    g.periodo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-layout">
      <h1 className="page-title">Registro de Notas</h1>

      {message && <div className="toast">{message}</div>}

      {students.length === 0 && (
        <div className="alert-info">
          ⚠️ Debes registrar estudiantes primero antes de agregar notas.
        </div>
      )}

      <div className="content-grid">
        <GradeForm
          gradeToEdit={gradeToEdit}
          students={students}
          onSave={handleSave}
          onCancel={() => setGradeToEdit(null)}
        />

        <div className="list-section">
          <input
            className="search-input"
            type="text"
            placeholder="Buscar por estudiante, materia o período..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <GradeList
            grades={filteredGrades}
            onEdit={setGradeToEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default GradesPage;