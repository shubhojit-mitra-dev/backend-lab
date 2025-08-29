// Items model with a list of items and required methods to access it

let items = [];

const generateId = () => {
    return Math.random().toString(36).substring(2, 10);
};

export const getItems = () => [...items];

export const getItemById = (id) => items.find(item => item.id === id);

export const createItem = (itemData) => {
    const newItem = {
        id: generateId(),
        ...itemData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    items.push(newItem);
    return newItem;
};

export const updateItem = (id, itemData) => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;
    
    const updatedItem = {
        ...items[index],
        ...itemData,
        updatedAt: new Date().toISOString()
    };
    
    items[index] = updatedItem;
    return updatedItem;
};

export const deleteItem = (id) => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return false;
    
    items = items.filter(item => item.id !== id);
    return true;
};
