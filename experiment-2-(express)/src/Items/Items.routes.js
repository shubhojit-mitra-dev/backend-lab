import express from 'express';
import * as itemsController from './Items.controller.js';

const router = express.Router();

router.get('/', itemsController.getAllItems);

router.get('/:id', itemsController.getItem);

router.post('/', itemsController.addItem);

router.put('/:id', itemsController.updateItemById);

router.delete('/:id', itemsController.deleteItemById);

export default router;