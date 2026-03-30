function getInitials(name) {
  return name.trim().split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

function TeacherItem({ teacher, onEdit, onDelete }) {
  const { id, nombre, documento, materia, grado, correo } = teacher;

  const handleDelete = () => {
    const confirmar = window.confirm(`¿Eliminar a ${nombre}? Esta acción no se puede deshacer.`);
    if (confirmar) onDelete(id);
  };

  return (
    <div className="student-item">
      <div className="avatar avatar-teacher">{getInitials(nombre)}</div>

      <div className="student-info">
        <p className="student-name">{nombre}</p>
        <p className="student-meta">
          Doc: {documento} · {materia}{correo ? ` · ${correo}` : ''}
        </p>
      </div>

      <span className="grade-badge">{grado}</span>

      <div className="item-actions">
        <button className="btn-icon btn-edit" onClick={() => onEdit(teacher)}>
          ✎
        </button>
        <button className="btn-icon btn-delete" onClick={handleDelete}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default TeacherItem;