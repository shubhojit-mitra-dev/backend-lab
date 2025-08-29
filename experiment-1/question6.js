
const fs = require('fs').promises;
const { createReadStream, createWriteStream } = require('fs');

const inputFilePath = './constants/input.txt';
const outputFilePath = './constants/output.txt';

fs.stat(inputFilePath)
  .then(() => {
    const readStream = createReadStream(inputFilePath);
    const writeStream = createWriteStream(outputFilePath);

    readStream.pipe(writeStream);

    return new Promise((resolve, reject) => {
      readStream.on('error', reject);
      writeStream.on('error', reject);
      writeStream.on('finish', resolve);
    });
  })
  .catch((error) => {
    console.error('Error encountered:', error);
  });


  // Logical Error: Missing error handling for 'ENOENT' code in fs.stat callback
  // .catch((error) => {
  //   if (error.code == 'ENOENT') {
  //     console.error('File not found:', inputFilePath);
  //   } else {
  //     console.error('Error encountered:', error);
  //   }
  // })
