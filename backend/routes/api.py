from flask import Flask, Blueprint, jsonify, request
import random
import requests
import os
from dotenv import load_dotenv

load_dotenv()
API_KEY = os.getenv('WEATHER_API_KEY')
CITY = "Accra,gh"

api_bp = Blueprint('api', __name__)

# Sensors endpoint
@api_bp.route('/sensors', methods=['GET'])
def get_sensors():
    data = {
        "temperature": round(random.uniform(20,30),1),
        "humidity": random.randint(60,80),
        "soilMoisture": random.randint(35,65),
        "soilPh": round(random.uniform(5.5,7.5),1),
        "lightIntensity": random.randint(500,1000),
        "nutrients": random.choice(["Low","Medium","Good"])
    }
    return jsonify([data])

# Weather endpoint
@api_bp.route('/weather', methods=['GET'])
def get_weather():
    try:
        url = f"http://api.openweathermap.org/data/2.5/weather?q={CITY}&appid={API_KEY}&units=metric"
        response = requests.get(url)
        data = response.json()
        return jsonify(data)
    except:
        return jsonify({"error": "Failed to fetch weather"}), 500

# Irrigation endpoint
@api_bp.route('/irrigation', methods=['POST'])
def irrigation():
    data = request.get_json()
    field = data.get('field','Unknown')
    return jsonify({"message": f"Irrigation triggered for Field {field} 💧"})

# Pest detection endpoint
@api_bp.route('/pest', methods=['GET'])
def pest():
    pests = ['Aphids','Locusts','Fungus','None']
    risks = ['Low','Medium','High']
    recommendations = [
        'Monitor closely',
        'Apply organic pesticide',
        'Increase irrigation',
        'No action needed'
    ]
    result = {
        "pest": random.choice(pests),
        "risk": random.choice(risks),
        "recommendation": random.choice(recommendations)
    }
    return jsonify(result)

# ------------------------------
# Crops endpoint (in-memory storage for now)
# ------------------------------
crops = [
    {"name": "Maize"},
    {"name": "Tomatoes"},
    {"name": "Cassava"}
]

@api_bp.route('/crops', methods=['GET', 'POST'])
def manage_crops():
    if request.method == 'POST':
        data = request.get_json()
        crop = data.get("name")
        if crop and not any(c['name'].lower() == crop.lower() for c in crops):
            crops.append({"name": crop})
            return jsonify({"message": "Crop added!", "crops": crops}), 201
        return jsonify({"message": "Crop already exists or invalid"}), 400
    
    return jsonify(crops)

# ------------------------------
# App Setup
# ------------------------------
app = Flask(__name__)
app.register_blueprint(api_bp, url_prefix="/api")

if __name__ == "__main__":
    app.run(debug=True)
