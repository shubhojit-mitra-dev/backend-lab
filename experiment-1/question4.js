const fs = require('fs').promises;
const { createReadStream } = require('fs');

async function readFileWithStream(filePath) {
  try {
    await fs.access(filePath);
    
    const readStream = createReadStream(filePath, 'utf8');
    
    readStream.on('data', (chunk) => {
      console.log('file data: ', chunk);
    });
    
    readStream.on('error', (err) => {
      console.error('Error reading file:', err);
    });
    
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Error: File not found -', filePath);
    } else {
      console.error('Error accessing file:', error);
    }
  }
}

const filePath = './constants/testFile.txt';
readFileWithStream(filePath);
