import StudentItem from './StudentItem';

function StudentList({ students, onEdit, onDelete }) {
  // Si no hay estudiantes muestra un mensaje
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay estudiantes registrados aún.</p>
        <p>Usa el formulario para agregar el primero.</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default StudentList;