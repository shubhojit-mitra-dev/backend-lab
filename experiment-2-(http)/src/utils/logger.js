const getTimeStamp = () => new Date().toISOString();

export const logger = {
  info: (message, obj = '') => {
    console.log(`[${getTimeStamp()}] [INFO] ${message}`, obj);
  },
  error: (message, error = '') => {
    console.error(`[${getTimeStamp()}] [ERROR] ${message}`, error);
  },
  request: (req) => {
    logger.info(`[${req.method}] ${req.url}`, {
      headers: req.headers,
      query: req.query,
      params: req.params,
    });
  },
};
