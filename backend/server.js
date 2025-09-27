const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/predict', async (req, res) => {
  try {
    const studentData = req.body;
    // Forward data to Python ML API
    const response = await axios.post('http://localhost:5000/predict', studentData);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Prediction error' });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
