import http from 'http';
import { parseUrl } from './utils/http.utils.js';
import { parse } from 'url';
import { HTTP_STATUS, MIME_TYPES } from './config/server.config.js';
import { router } from './items/items.routes.js';
import { logger } from './utils/logger.js';

export const server = http.createServer(async (req, res) => {
  const parsedUrl = parse(req.url, true);
  req.query = parsedUrl.query;
  
  logger.request({
    method: req.method,
    url: req.url,
    headers: req.headers,
    query: req.query,
  });

  if (req.method === 'POST' || req.method === 'PUT') {
    try {
      const body = await parseRequestBody(req);
      req.body = body;
    } catch (error) {
      res.statusCode = HTTP_STATUS.BAD_REQUEST;
      res.setHeader('Content-Type', MIME_TYPES.json);
      res.end(JSON.stringify({ error: 'Invalid JSON' }));
      return;
    }
  }

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  router(req, res);
});

server.on('error', (error) => {
  logger.error('Server error:', error);
  process.exit(1);
});

async function parseRequestBody(req) {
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
}
