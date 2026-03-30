import TeacherItem from './TeacherItem';

function TeacherList({ teachers, onEdit, onDelete }) {
  if (teachers.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay docentes registrados aún.</p>
        <p>Usa el formulario para agregar el primero.</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      {teachers.map((teacher) => (
        <TeacherItem
          key={teacher.id}
          teacher={teacher}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TeacherList;