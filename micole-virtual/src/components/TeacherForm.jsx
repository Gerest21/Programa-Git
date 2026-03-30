import { useState, useEffect } from 'react';

const INITIAL_FORM = {
  nombre: '', documento: '', materia: '',
  grado: '', correo: '', telefono: '',
};

const GRADOS = ['1°','2°','3°','4°','5°','6°','7°','8°','9°','10°','11°'];

const MATERIAS = [
  'Matemáticas', 'Español', 'Ciencias Naturales', 'Ciencias Sociales',
  'Inglés', 'Educación Física', 'Arte', 'Ética', 'Religión', 'Informática',
];

function TeacherForm({ teacherToEdit, onSave, onCancel }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (teacherToEdit) {
      setForm(teacherToEdit);
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [teacherToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!form.documento.trim()) newErrors.documento = 'El documento es obligatorio';
    if (!form.materia) newErrors.materia = 'Selecciona una materia';
    if (!form.grado) newErrors.grado = 'Selecciona un grado';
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

  const isEditing = Boolean(teacherToEdit);

  return (
    <div className="card form-card">
      <h2 className="card-title">
        {isEditing ? '✏️ Editar docente' : '➕ Nuevo docente'}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="nombre">Nombre completo *</label>
          <input
            id="nombre" name="nombre" type="text"
            value={form.nombre} onChange={handleChange}
            placeholder="Ej: Carlos Martínez"
          />
          {errors.nombre && <span className="error-msg">{errors.nombre}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="documento">Documento *</label>
          <input
            id="documento" name="documento" type="text"
            value={form.documento} onChange={handleChange}
            placeholder="Ej: 12345678"
          />
          {errors.documento && <span className="error-msg">{errors.documento}</span>}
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
          <label htmlFor="grado">Grado asignado *</label>
          <select id="grado" name="grado" value={form.grado} onChange={handleChange}>
            <option value="">Selecciona un grado</option>
            {GRADOS.map((g) => <option key={g}>{g}</option>)}
          </select>
          {errors.grado && <span className="error-msg">{errors.grado}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo" name="correo" type="email"
            value={form.correo} onChange={handleChange}
            placeholder="docente@email.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono" name="telefono" type="tel"
            value={form.telefono} onChange={handleChange}
            placeholder="311 234 5678"
          />
        </div>

        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Actualizar' : 'Guardar docente'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TeacherForm;