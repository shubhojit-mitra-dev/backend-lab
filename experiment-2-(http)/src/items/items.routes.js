import { parseUrl } from '../utils/http.utils.js';
import { MIME_TYPES } from '../config/server.config.js';
import * as itemsController from './items.controller.js';

const ITEM_ID_PATTERN = '/[^/]+';

const routes = [
  {
    method: 'GET',
    path: '/api/items',
    handler: itemsController.getItems,
  },
  {
    method: 'GET',
    path: new RegExp(`^/api/items${ITEM_ID_PATTERN}$`),
    handler: itemsController.getItem,
  },
  {
    method: 'POST',
    path: '/api/items',
    handler: itemsController.createItem,
  },
  {
    method: 'PUT',
    path: new RegExp(`^/api/items${ITEM_ID_PATTERN}$`),
    handler: itemsController.updateItem,
  },
  {
    method: 'DELETE',
    path: new RegExp(`^/api/items${ITEM_ID_PATTERN}$`),
    handler: itemsController.deleteItem,
  },
];

export const router = (req, res) => {
  const { path } = parseUrl(req.url);
  const route = routes.find(
    (route) => 
      route.method === req.method && 
      (typeof route.path === 'string' 
        ? route.path === path 
        : route.path.test(path))
  );

  if (!route) {
    res.statusCode = 404;
    res.setHeader('Content-Type', MIME_TYPES.json);
    res.end(JSON.stringify({ error: 'Not Found' }));
    return;
  }

  // Extract ID from URL if it's a dynamic route
  if (route.path instanceof RegExp) {
    const match = path.match(/^\/api\/items\/([^/]+)$/);
    if (match) {
      req.params = { id: match[1] };
    }
  }

  route.handler(req, res);
};
