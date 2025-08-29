import { getItems, getItemById, createItem, updateItem, deleteItem } from './Items.model.js';

export const getAllItems = (req, res) => {
    try {
        const items = getItems();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching items', error: error.message });
    }
};

export const getItem = (req, res) => {
    try {
        const item = getItemById(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching item', error: error.message });
    }
};

export const addItem = (req, res) => {
    try {
        const { name, description } = req.body;
        
        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const newItem = createItem({ name, description });
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: 'Error creating item', error: error.message });
    }
};

export const updateItemById = (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        
        const updatedItem = updateItem(id, { name, description });
        if (!updatedItem) {
            return res.status(404).json({ message: 'Item not found' });
        }
        
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: 'Error updating item', error: error.message });
    }
};

export const deleteItemById = (req, res) => {
    try {
        const { id } = req.params;
        const isDeleted = deleteItem(id);
        
        if (!isDeleted) {
            return res.status(404).json({ message: 'Item not found' });
        }
        
        res.status(200).json({ message: 'Item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting item', error: error.message });
    }
};