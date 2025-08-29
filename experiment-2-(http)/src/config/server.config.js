export const PORT = process.env.PORT || 3000;
export const HOST = process.env.HOST || 'localhost';

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export const MIME_TYPES = {
  json: 'application/json',
  text: 'text/plain',
};

export const API_PREFIX = '/api/items';
