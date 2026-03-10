export const createService = (storageKey, initialData = []) => {
  // 1. Initialize data from LocalStorage
  const loadFromDisk = () => {
    try {
      const saved = localStorage.getItem(`app_data_${storageKey}`);
      return saved ? JSON.parse(saved) : initialData;
    } catch (error) {
      console.error("Failed to load from disk:", error);
      return initialData;
    }
  };

  // Internal state
  let data = loadFromDisk(); 
  const listeners = new Set();

  // 2. Internal Helper to sync Disk and UI
  const syncAndBroadcast = () => {
    // Save to Disk
    localStorage.setItem(`app_data_${storageKey}`, JSON.stringify(data));
    
    // Notify Listeners (useService hook)
    listeners.forEach((fn) => fn());
  };

  return {
    // --- Subscription Logic ---
    subscribe: (callback) => {
      listeners.add(callback);
      return () => listeners.delete(callback);
    },

    // --- Data Access ---
    // IMPORTANT: Return a NEW array reference so React detects the change
    getAll: () => {
      
     return [...data]
    },

    // --- Generic CRUD ---
    save: (item) => {
      // Create a copy of the data array to ensure immutability
      
      if (item.id) {
        // Update existing item
        data = data.map((i) => (i.id === item.id ? { ...i, ...item } : i));
      } else {
        // Create new item with unique timestamp ID
        const newItem = { ...item, id: Date.now() }; 
        data = [...data, newItem];
        
      }
      
      
      syncAndBroadcast();
    },

    remove: (id) => {
      data = data.filter((i) => i.id !== id);
      syncAndBroadcast();
    },

    // Standard Update
    update: (id, updatedFields) => {
      data = data.map((i) => 
        i.id === id ? { ...i, ...updatedFields } : i
      );
      syncAndBroadcast();
    }
  };
};