import * as itemModel from './items.model.js';
import { HTTP_STATUS } from '../config/server.config.js';
import { sendResponse } from '../utils/http.utils.js';
import { logger } from '../utils/logger.js';

export const getItems = async (req, res) => {
  try {
    const items = itemModel.getItems();
    sendResponse(res, HTTP_STATUS.OK, items);
  } catch (error) {
    logger.error('Error getting items:', error);
    sendResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, { error: 'Internal server error' });
  }
};

export const getItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = itemModel.getItemById(id);
    
    if (!item) {
      return sendResponse(res, HTTP_STATUS.NOT_FOUND, { error: 'Item not found' });
    }
    
    sendResponse(res, HTTP_STATUS.OK, item);
  } catch (error) {
    logger.error('Error getting item:', error);
    sendResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, { error: 'Internal server error' });
  }
};

export const createItem = async (req, res) => {
  try {
    const { name, description, completed = false } = req.body;
    
    if (!name) {
      return sendResponse(res, HTTP_STATUS.BAD_REQUEST, { error: 'Name is required' });
    }
    
    const newItem = itemModel.createItem({ name, description, completed });
    logger.info('Item created:', newItem);
    
    sendResponse(res, HTTP_STATUS.CREATED, newItem);
  } catch (error) {
    logger.error('Error creating item:', error);
    sendResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, { error: 'Internal server error' });
  }
};

export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, completed } = req.body;
    
    const updatedItem = itemModel.updateItem(id, { name, description, completed });
    
    if (!updatedItem) {
      return sendResponse(res, HTTP_STATUS.NOT_FOUND, { error: 'Item not found' });
    }
    
    logger.info('Item updated:', updatedItem);
    sendResponse(res, HTTP_STATUS.OK, updatedItem);
  } catch (error) {
    logger.error('Error updating item:', error);
    sendResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, { error: 'Internal server error' });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const isDeleted = itemModel.deleteItem(id);
    
    if (!isDeleted) {
      return sendResponse(res, HTTP_STATUS.NOT_FOUND, { error: 'Item not found' });
    }
    
    logger.info('Item deleted:', id);
    sendResponse(res, HTTP_STATUS.NO_CONTENT);
  } catch (error) {
    logger.error('Error deleting item:', error);
    sendResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, { error: 'Internal server error' });
  }
};
