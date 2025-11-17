// Server/server.js 
/**
 * Simple Express server to serve student data  with CORS enabled. 
 * 
 * Endpoints:
 * GET /passedStudents - returns students with marks >= 50
 * GET /studentsAbove/:mark - returns students with marks >= :mark  
 *      
 */
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Example endpoints
app.get("/passedStudents", (req, res) => {
  // Sample data  
  // In a real application, this data would come from a database  
  // Filter students with marks >= 50 
  const students = [
    { id: 1, name: "Alice", mark: 92 },
    { id: 2, name: "Bob", mark: 48 },
    { id: 3, name: "Cara", mark: 76 }
  ].filter(s => s.mark >= 50);
  res.json(students);
});

app.get("/studentsAbove/:mark", (req, res) => {
  const threshold = Number(req.params.mark);
  const students = [
    { id: 1, name: "Alice", mark: 92 },
    { id: 3, name: "Cara", mark: 76 }
  ].filter(s => s.mark >= threshold);
  res.json(students);
});

// Start the server 
// Use PORT from environment or default to 5000 
// Listen on all network interfaces 
// Log a message when the server is running
// on the specified port.
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));

