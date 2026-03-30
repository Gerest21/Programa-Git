import { useState, useEffect } from 'react';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import { studentService } from '../services/studentService';

function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  // Carga los estudiantes al abrir la página
  useEffect(() => {
    setStudents(studentService.getAll());
  }, []);

  const notify = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 2500);
  };

  const handleSave = (formData) => {
    if (studentToEdit) {
      if (studentService.existsByDocumento(formData.documento, studentToEdit.id)) {
        notify('⚠️ Ese documento ya pertenece a otro estudiante');
        return;
      }
      studentService.update(studentToEdit.id, formData);
      notify(`✅ ${formData.nombre} actualizado correctamente`);
    } else {
      if (studentService.existsByDocumento(formData.documento)) {
        notify('⚠️ Ya existe un estudiante con ese documento');
        return;
      }
      studentService.create(formData);
      notify(`✅ ${formData.nombre} registrado correctamente`);
    }
    setStudents(studentService.getAll());
    setStudentToEdit(null);
  };

  const handleDelete = (id) => {
    studentService.remove(id);
    setStudents(studentService.getAll());
    if (studentToEdit?.id === id) setStudentToEdit(null);
    notify('🗑️ Estudiante eliminado');
  };

  const filteredStudents = students.filter((s) =>
    s.nombre.toLowerCase().includes(search.toLowerCase()) ||
    s.documento.includes(search)
  );

  return (
    <div className="page-layout">
      <h1 className="page-title">Gestión de Estudiantes</h1>

      {message && <div className="toast">{message}</div>}

      <div className="content-grid">
        <StudentForm
          studentToEdit={studentToEdit}
          onSave={handleSave}
          onCancel={() => setStudentToEdit(null)}
        />

        <div className="list-section">
          <input
            className="search-input"
            type="text"
            placeholder="Buscar por nombre o documento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <StudentList
            students={filteredStudents}
            onEdit={setStudentToEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default StudentsPage;