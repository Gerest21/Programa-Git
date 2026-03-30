import { useState, useEffect } from 'react';

const INITIAL_FORM = {
  nombre: '', documento: '', grado: '',
  correo: '', telefono: '',
};

const GRADOS = ['1°','2°','3°','4°','5°','6°','7°','8°','9°','10°','11°'];

function StudentForm({ studentToEdit, onSave, onCancel }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  // Cuando llega un estudiante a editar, carga sus datos
  useEffect(() => {
    if (studentToEdit) {
      setForm(studentToEdit);
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [studentToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!form.documento.trim()) newErrors.documento = 'El documento es obligatorio';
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

  const isEditing = Boolean(studentToEdit);

  return (
    <div className="card form-card">
      <h2 className="card-title">
        {isEditing ? '✏️ Editar estudiante' : '➕ Nuevo estudiante'}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="nombre">Nombre completo *</label>
          <input
            id="nombre" name="nombre" type="text"
            value={form.nombre} onChange={handleChange}
            placeholder="Ej: Ana García Ruiz"
          />
          {errors.nombre && <span className="error-msg">{errors.nombre}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="documento">Documento *</label>
          <input
            id="documento" name="documento" type="text"
            value={form.documento} onChange={handleChange}
            placeholder="Ej: 10234567"
          />
          {errors.documento && <span className="error-msg">{errors.documento}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="grado">Grado *</label>
          <select id="grado" name="grado" value={form.grado} onChange={handleChange}>
            <option value="">Selecciona un grado</option>
            {GRADOS.map((g) => <option key={g}>{g}</option>)}
          </select>
          {errors.grado && <span className="error-msg">{errors.grado}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="correo">Correo del acudiente</label>
          <input
            id="correo" name="correo" type="email"
            value={form.correo} onChange={handleChange}
            placeholder="acudiente@email.com"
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
            {isEditing ? 'Actualizar' : 'Guardar estudiante'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;