const fs = require('fs').promises;
const { createWriteStream } = require('fs');

async function writeFileWithStream(filePath, data) {
  return fs.stat(filePath)
    .then(() => {
      const writeStream = createWriteStream(filePath, 'utf8');

      return new Promise((resolve, reject) => {
        writeStream.on('finish', () => console.log('data successfully written!'));
        writeStream.on('error', reject);
        writeStream.on('end', resolve);
      });
    })
    .catch((error) => {
      if (error.code == 'ENOENT') {
        fs.writeFile(filePath, data)
          .then(() => console.log('File created!'))
          .catch((error) => {
            console.error('Error creating file:', error);
          });
      } else {
        console.error('Error writing file:', error);
      }
    });
}

const filePath = './constants/output.txt';
const data = 'Hello, Node.js!';
writeFileWithStream(filePath, data);
