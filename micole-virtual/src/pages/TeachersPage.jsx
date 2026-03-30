import { useState, useEffect } from 'react';
import TeacherForm from '../components/TeacherForm';
import TeacherList from '../components/TeacherList';
import { teacherService } from '../services/teacherService';

function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [teacherToEdit, setTeacherToEdit] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setTeachers(teacherService.getAll());
  }, []);

  const notify = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 2500);
  };

  const handleSave = (formData) => {
    if (teacherToEdit) {
      if (teacherService.existsByDocumento(formData.documento, teacherToEdit.id)) {
        notify('⚠️ Ese documento ya pertenece a otro docente');
        return;
      }
      teacherService.update(teacherToEdit.id, formData);
      notify(`✅ ${formData.nombre} actualizado correctamente`);
    } else {
      if (teacherService.existsByDocumento(formData.documento)) {
        notify('⚠️ Ya existe un docente con ese documento');
        return;
      }
      teacherService.create(formData);
      notify(`✅ ${formData.nombre} registrado correctamente`);
    }
    setTeachers(teacherService.getAll());
    setTeacherToEdit(null);
  };

  const handleDelete = (id) => {
    teacherService.remove(id);
    setTeachers(teacherService.getAll());
    if (teacherToEdit?.id === id) setTeacherToEdit(null);
    notify('🗑️ Docente eliminado');
  };

  const filteredTeachers = teachers.filter((t) =>
    t.nombre.toLowerCase().includes(search.toLowerCase()) ||
    t.documento.includes(search) ||
    t.materia.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-layout">
      <h1 className="page-title">Gestión de Docentes</h1>

      {message && <div className="toast">{message}</div>}

      <div className="content-grid">
        <TeacherForm
          teacherToEdit={teacherToEdit}
          onSave={handleSave}
          onCancel={() => setTeacherToEdit(null)}
        />

        <div className="list-section">
          <input
            className="search-input"
            type="text"
            placeholder="Buscar por nombre, documento o materia..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <TeacherList
            teachers={filteredTeachers}
            onEdit={setTeacherToEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default TeachersPage;