import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    GRE_Score: '',
    TOEFL_Score: '',
    University_Rating: '',
    SOP: '',
    LOR: '',
    CGPA: '',
    Research: 0
  });
  const [result, setResult] = useState(null);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/predict', formData);
      setResult(response.data);
    } catch (error) {
      setResult({ error: "Prediction error" });
    }
  };

  return (
    <div className="container">
      <h1>GRE Admission Prediction</h1>
      <form onSubmit={handleSubmit}>
        {["GRE_Score", "TOEFL_Score", "University_Rating", "SOP", "LOR", "CGPA"].map(field => (
          <div key={field}>
            <label>{field.replace('_', ' ')}: </label>
            <input
              type="number"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <div>
          <label>Research (0 or 1): </label>
          <input
            type="number"
            name="Research"
            value={formData.Research}
            onChange={handleChange}
            min="0" max="1"
            required
          />
        </div>
        <button type="submit">Predict Admission</button>
      </form>
      {result && (
        <div className="result">
          <h3>Prediction Result:</h3>
          {result.error ? <p>{result.error}</p> : <p>{result.admitted ? "Admitted" : "Not Admitted"}</p>}
        </div>
      )}
    </div>
  );
}

export default App;
