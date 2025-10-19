const express = require('express');
const app = express();

// To handle form data (using middleware to parse URL-encoded data)
app.use(express.urlencoded({ extended: true }));

// Serve static files (optional for your styles)
app.use(express.static('public'));

// Route for displaying the feedback form
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Feedback Form</title></head>
      <body>
      <style>
        fieldset {
          width: 400px;
          border: 2px solid #ccc;
          border-radius: 8px;
          padding: 20px;
          background: #fff;
        }
        legend {
          font-size: 1.3em;
          font-weight: bold;
          text-align: center;
          padding: 0 10px;
        }
        label {
          display: block;
          margin-top: 10px;
          font-weight: bold;
        }
      </style>
      <fieldset>
        <legend>Feedback Form</legend>
        <form action="/result" method="POST">
          <label for="name">Your Name:</label>
          <input type="text" name="name" id="name" required><br><br>

          <label for="course">Course Title:</label>
          <select name="course" id="course">
            <option value="PHP Track">PHP Track</option>
            <option value="JavaScript Track">JavaScript Track</option>
            <option value="Python Track">Python Track</option>
            <option value="CSS Track">CSS Track</option>
            <option value="HTML Track">HTML Track</option>
          </select><br><br>

          <label for="score">Given Score (1-10):</label>
          <input type="number" name="score" id="score" min="1" max="10" required><br><br>

          <label for="reason">Reason:</label><br>
          <textarea name="reason" id="reason" rows="4" cols="50" required></textarea><br><br>

          <button type="submit">Submit</button>
        </fieldset>
        </form>
      </body>
    </html>
  `);
});

// Route for handling form submission and displaying the submitted entry
app.post('/result', (req, res) => {
  const { name, course, score, reason } = req.body;
  res.send(`
    <html>
      <head><title>Submitted Entry</title></head>
      <body>
      <style>
        fieldset {
          width: 400px;
          border: 2px solid #ccc;
          border-radius: 8px;
          padding: 20px;
          background: #fff;
        }
        legend {
          font-size: 1.3em;
          font-weight: bold;
          text-align: center;
          padding: 0 10px;
        }
        label {
          display: block;
          margin-top: 10px;
          font-weight: bold;
        }
      </style>
      <fieldset>
        <legend>Submitted Entry</legend>
        <p><strong>Name:</strong> ${name || 'N/A'}</p>
        <p><strong>Course Title:</strong> ${course}</p>
        <p><strong>Given Score (1-10):</strong> ${score}pts</p>
        <p><strong>Reason:</strong><br>${reason}</p>
        <button onclick="location.href='/'">Return</button>
      </fieldset>
      </body>
    </html>
  `);
});

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


