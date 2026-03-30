const STORAGE_KEY = 'micole_grades';

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const gradeService = {
  getAll: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveAll: (grades) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(grades));
  },

  create: (data) => {
    const grades = gradeService.getAll();
    const newGrade = { id: generateId(), ...data };
    gradeService.saveAll([...grades, newGrade]);
    return newGrade;
  },

  update: (id, data) => {
    const grades = gradeService.getAll().map((g) =>
      g.id === id ? { ...g, ...data } : g
    );
    gradeService.saveAll(grades);
  },

  remove: (id) => {
    const grades = gradeService.getAll().filter((g) => g.id !== id);
    gradeService.saveAll(grades);
  },

  // Obtiene las notas de un estudiante específico
  getByStudent: (studentId) => {
    return gradeService.getAll().filter((g) => g.studentId === studentId);
  },
};