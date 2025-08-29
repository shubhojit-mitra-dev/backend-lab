import { app } from "./server.js";

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});


// Syntax Error: Missing '.js' in import statement
// Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/black-knight-05/Desktop/Developer/college/
// backend-lab/experiment-2/src/server' imported from /home/black-knight-05/Desktop/Developer/college/
// backend-lab/experiment-2/src/index.js