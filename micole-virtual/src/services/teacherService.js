const STORAGE_KEY = 'micole_teachers';

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const teacherService = {
  getAll: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveAll: (teachers) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teachers));
  },

  create: (data) => {
    const teachers = teacherService.getAll();
    const newTeacher = { id: generateId(), ...data };
    teacherService.saveAll([...teachers, newTeacher]);
    return newTeacher;
  },

  update: (id, data) => {
    const teachers = teacherService.getAll().map((t) =>
      t.id === id ? { ...t, ...data } : t
    );
    teacherService.saveAll(teachers);
  },

  remove: (id) => {
    const teachers = teacherService.getAll().filter((t) => t.id !== id);
    teacherService.saveAll(teachers);
  },

  existsByDocumento: (documento, excludeId = null) => {
    return teacherService
      .getAll()
      .some((t) => t.documento === documento && t.id !== excludeId);
  },
};