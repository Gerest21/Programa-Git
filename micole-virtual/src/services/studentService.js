const STORAGE_KEY = 'micole_students';

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const studentService = {
  getAll: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveAll: (students) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  },

  create: (data) => {
    const students = studentService.getAll();
    const newStudent = { id: generateId(), ...data };
    studentService.saveAll([...students, newStudent]);
    return newStudent;
  },

  update: (id, data) => {
    const students = studentService.getAll().map((s) =>
      s.id === id ? { ...s, ...data } : s
    );
    studentService.saveAll(students);
  },

  remove: (id) => {
    const students = studentService.getAll().filter((s) => s.id !== id);
    studentService.saveAll(students);
  },

  existsByDocumento: (documento, excludeId = null) => {
    return studentService
      .getAll()
      .some((s) => s.documento === documento && s.id !== excludeId);
  },
};