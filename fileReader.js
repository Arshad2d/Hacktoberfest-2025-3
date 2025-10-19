const fs = require('fs');
const path = require('path');

// Function to read a file safely
function readFileSafe(filePath) {
  try {
    // Check if path is provided
    if (!filePath) {
      throw new Error('File path is required.');
    }

    // Resolve absolute path
    const resolvedPath = path.resolve(filePath);

    // Check if file exists
    if (!fs.existsSync(resolvedPath)) {
      throw new Error(`File not found at path: ${resolvedPath}`);
    }

    // Check if it's a file and not a directory
    const stats = fs.statSync(resolvedPath);
    if (!stats.isFile()) {
      throw new Error(`The path is not a file: ${resolvedPath}`);
    }

    // Read the file content
    const data = fs.readFileSync(resolvedPath, 'utf8');
    console.log('File content:\n', data);
  } catch (err) {
    // Handle known errors
    console.error('Error reading file:', err.message);
  }
}

// Example usage
readFileSafe('./data/sample.txt');
