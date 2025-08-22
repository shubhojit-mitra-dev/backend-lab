const http = require('http');
const fs = require('fs').promises;

const server = http.createServer(async (req, res) => {
  const filePath = `${__dirname}/constants/testFile.txt`;

  fs.readFile(filePath, 'utf8')
    .then(data => {
      res.statusCode = 200;
      res.end(`File content: ${data}`);
    })
    .catch(error => {
      console.error('Server error:', error);
      res.statusCode = 500;
      res.end('Internal Server Error');
    });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
