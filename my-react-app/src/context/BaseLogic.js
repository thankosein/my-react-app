// src/context/BaseLogic.js

export const crudOperations = (data, setData) => ({
  save: (item) => {
    setData(prev => {
      const exists = prev.find(i => i.id === item.id);
      return exists 
        ? prev.map(i => i.id === item.id ? item : i) 
        : [...prev, item];
    });
  },
  remove: (id) => {
    setData(prev => prev.filter(i => i.id !== id));
  }
});

