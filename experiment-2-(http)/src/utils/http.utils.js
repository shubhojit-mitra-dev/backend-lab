import { HTTP_STATUS, MIME_TYPES } from '../config/server.config.js';

export const parseRequestBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = [];
    
    req.on('data', (chunk) => {
      body.push(chunk);
    });

    req.on('end', () => {
      try {
        if (body.length) {
          body = JSON.parse(Buffer.concat(body).toString());
        } else {
          body = {};
        }
        resolve(body);
      } catch (error) {
        reject(new Error('Invalid JSON'));
      }
    });

    req.on('error', (error) => {
      reject(error);
    });
  });
};

export const sendResponse = (res, statusCode, data = null) => {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', MIME_TYPES.json);
  
  if (data) {
    res.end(JSON.stringify(data));
  } else {
    res.end();
  }
};

export const parseUrl = (url) => {
  const urlParts = url.split('?');
  const path = urlParts[0];
  const query = new URLSearchParams(urlParts[1] || '');
  
  return { path, query };
};
