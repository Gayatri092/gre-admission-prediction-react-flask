from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import matplotlib.pyplot as plt

app = Flask(__name__)
CORS(app)

# Load dataset
df = pd.read_csv('Admission_Predict.csv')

# Rename columns to remove spaces for convenience
df.columns = df.columns.str.strip().str.replace(' ', '_')

# Create binary target variable 'Admitted' based on chance_of_admit threshold of 0.8
df['Admitted'] = (df['Chance_of_Admit'] >= 0.8).astype(int)

# Features and target
features = ['GRE_Score', 'TOEFL_Score', 'University_Rating', 'SOP', 'LOR', 'CGPA', 'Research']
target = 'Admitted'

# Prepare feature matrix and target vector
X = df[features]
y = df[target]

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42, stratify=y)

# Train Decision Tree Classifier
model = DecisionTreeClassifier(max_depth=4, random_state=42)
model.fit(X_train, y_train)

# (Optional) Evaluate
y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))
print(classification_report(y_test, y_pred))
print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred))

# (Optional) Plot tree - comment this out if running on server without display
# plt.figure(figsize=(14,8))
# plot_tree(model, feature_names=features, class_names=['Not Admitted', 'Admitted'], filled=True)
# plt.show()

# Flask API endpoint for prediction
@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    try:
        # Extract features from request JSON in correct order
        input_data = [data[feature] for feature in features]
        input_array = np.array(input_data).reshape(1, -1)
        
        # Make prediction
        prediction = model.predict(input_array)[0]
        
        # Return prediction as JSON
        return jsonify({'admitted': int(prediction)})
    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    app.run(port=5000)
