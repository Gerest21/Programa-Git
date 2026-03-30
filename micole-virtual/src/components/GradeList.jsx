function getNotaColor(nota) {
  if (nota >= 4.0) return 'nota-alta';
  if (nota >= 3.0) return 'nota-media';
  return 'nota-baja';
}

function GradeList({ grades, onEdit, onDelete }) {
  if (grades.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay notas registradas aún.</p>
        <p>Usa el formulario para agregar la primera.</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      {grades.map((grade) => (
        <div key={grade.id} className="student-item">
          <div className={`nota-badge-big ${getNotaColor(grade.nota)}`}>
            {Number(grade.nota).toFixed(1)}
          </div>

          <div className="student-info">
            <p className="student-name">{grade.studentNombre}</p>
            <p className="student-meta">
              {grade.materia} · {grade.periodo}
              {grade.observacion ? ` · ${grade.observacion}` : ''}
            </p>
          </div>

          <div className="item-actions">
            <button className="btn-icon btn-edit" onClick={() => onEdit(grade)}>
              ✎
            </button>
            <button
              className="btn-icon btn-delete"
              onClick={() => {
                if (window.confirm('¿Eliminar esta nota?')) onDelete(grade.id);
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GradeList;