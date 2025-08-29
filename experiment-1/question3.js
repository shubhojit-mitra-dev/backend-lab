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



// Syntax Error: Missing async keyword in arrow function
// const server = http.createServer((req, res) => {
//   // ...
// });

// Syntax Error: Missing closing parenthesis in fs.readFile callback
// fs.readFile(filePath, 'utf8')
//   .then(data => {
//     res.statusCode = 200;
//     res.end(`File content: ${data}`);
//   })
//   .catch(error => {
//     console.error('Server error:', error);
//     res.statusCode = 500;
//     res.end('Internal Server Error');
//   })

// Undeclared variable 'error' in catch block
// fs.readFile(filePath, 'utf8')
//   .then(data => {
//     res.statusCode = 200;
//     res.end(`File content: ${data}`);
//   })
//   .catch(err => {
//     console.error('Server error:', error); // Should be 'err'
//     res.statusCode = 500;
//     res.end('Internal Server Error');
//   })

// Logical Error: Missing response status code for error case
// fs.readFile(filePath, 'utf8')
//   .then(data => {
//     res.end(`File content: ${data}`);
//   })
//   .catch(err => {
//     console.error('Server error:', err);
//     res.end('Internal Server Error');
//   })
