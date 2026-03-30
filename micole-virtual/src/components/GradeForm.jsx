import { useState, useEffect } from 'react';

const INITIAL_FORM = {
  studentId: '', studentNombre: '', materia: '',
  periodo: '', nota: '', observacion: '',
};

const MATERIAS = [
  'Matemáticas', 'Español', 'Ciencias Naturales', 'Ciencias Sociales',
  'Inglés', 'Educación Física', 'Arte', 'Ética', 'Religión', 'Informática',
];

const PERIODOS = ['Período 1', 'Período 2', 'Período 3', 'Período 4'];

function GradeForm({ gradeToEdit, students, onSave, onCancel }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (gradeToEdit) {
      setForm(gradeToEdit);
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [gradeToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Si cambia el estudiante, guarda también su nombre
    if (name === 'studentId') {
      const student = students.find((s) => s.id === value);
      setForm((prev) => ({
        ...prev,
        studentId: value,
        studentNombre: student ? student.nombre : '',
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.studentId) newErrors.studentId = 'Selecciona un estudiante';
    if (!form.materia) newErrors.materia = 'Selecciona una materia';
    if (!form.periodo) newErrors.periodo = 'Selecciona un período';
    if (!form.nota) {
      newErrors.nota = 'La nota es obligatoria';
    } else if (form.nota < 0 || form.nota > 5) {
      newErrors.nota = 'La nota debe estar entre 0 y 5';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSave(form);
    setForm(INITIAL_FORM);
  };

  const isEditing = Boolean(gradeToEdit);

  return (
    <div className="card form-card">
      <h2 className="card-title">
        {isEditing ? '✏️ Editar nota' : '➕ Registrar nota'}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="studentId">Estudiante *</label>
          <select id="studentId" name="studentId" value={form.studentId} onChange={handleChange}>
            <option value="">Selecciona un estudiante</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>{s.nombre} — {s.grado}</option>
            ))}
          </select>
          {errors.studentId && <span className="error-msg">{errors.studentId}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="materia">Materia *</label>
          <select id="materia" name="materia" value={form.materia} onChange={handleChange}>
            <option value="">Selecciona una materia</option>
            {MATERIAS.map((m) => <option key={m}>{m}</option>)}
          </select>
          {errors.materia && <span className="error-msg">{errors.materia}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="periodo">Período *</label>
          <select id="periodo" name="periodo" value={form.periodo} onChange={handleChange}>
            <option value="">Selecciona un período</option>
            {PERIODOS.map((p) => <option key={p}>{p}</option>)}
          </select>
          {errors.periodo && <span className="error-msg">{errors.periodo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="nota">Nota * (0.0 - 5.0)</label>
          <input
            id="nota" name="nota" type="number"
            min="0" max="5" step="0.1"
            value={form.nota} onChange={handleChange}
            placeholder="Ej: 4.5"
          />
          {errors.nota && <span className="error-msg">{errors.nota}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="observacion">Observación</label>
          <input
            id="observacion" name="observacion" type="text"
            value={form.observacion} onChange={handleChange}
            placeholder="Ej: Excelente desempeño"
          />
        </div>

        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Actualizar' : 'Guardar nota'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default GradeForm;