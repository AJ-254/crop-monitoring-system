### 🌾 AgriTech Pro - Crop Monitoring Dashboard
AgriTech Pro is a real-time crop monitoring dashboard designed to help farmers and agronomists track field conditions, crop health, and weather data. The dashboard provides live charts, tables, alerts, and control actions for efficient farm management.

---
### 🚀 Features
* 🌱 Real-Time Sensor Data
Monitor soil moisture, pH, light intensity, and nutrients.

* 📊 Crop Health Metrics
Visualize overall health, growth rate, and disease risk using dynamic charts.

* ☀️ Weather Monitoring
Display current temperature, humidity, wind speed, and precipitation.

* 🚨 Alerts & Notifications
Real-time alerts to notify potential issues with crops.

* 📋 Historical Data Table
View the last 10 sensor readings in an organized table.

* 💧 Smart Controls

1. Refresh dashboard data manually
2. Trigger irrigation per field

* 📈 Interactive Charts

1. Line chart for sensor trends
2. Bar chart for crop health metrics

* 📱 Responsive Design
Works across desktop and mobile devices.

---
### 🛠 Technologies Used
* Frontend: HTML5, CSS3 (gradients & hover effects), JavaScript

* Charts: Chart.js

* Backend API: Node.js/Express (or Python Flask)

* Data Sources: /api/sensors, /api/pest, /api/weather, /api/irrigation

---
### ⚡ Setup Instructions
1. Clone the repository
```bash
git clone <repository-url>
cd AgriTech-Pro 
```
2. Install dependencies (if backend is Node.js)
``` bash
npm install
```
3. Set Environment Variables
Add your OpenWeatherMap API key in .env:
```ini
WEATHER_API_KEY=YOUR_API_KEY
```
4. Run the Backend Server
``` bash
npm start
```
Server will run at http://localhost:3000 (or your configured port).

5. Open the Dashboard
Navigate to index.html in your browser or via local server.

---
### 🗂 File Structure
AgriTech-Pro/
├── assets/
│ └── images/            # Static images and assets
│
├── backend/             # Backend (Python APIs)
│ ├── routes/
│ │ ├── pycache/         # Auto-generated Python cache
│ │ └── api.py           # API route handlers
│ ├── .env               # Environment variables (API keys, configs)
│ ├── app.py             # Main backend app (entry point)
│ └── requirements.txt   # Python dependencies
│
├── frontend/            # Frontend (Dashboard UI)
│ ├── css/
│ │ └── styles.css       # Styling for the dashboard
│ ├── js/
│ │ └── app.js           # Frontend logic & charts
│ └── index.html         # Dashboard HTML
│── .gitignore
└── README.md            # Project documentation

---
### 🎯 Usage
1. Open the dashboard in a browser.
2. Dashboard fetches live data automatically every 10 seconds.
3. View sensor metrics, crop health charts, weather information, and alerts.
4. Use the dropdown to select a field and trigger irrigation as needed.
5. Refresh dashboard manually if desired.

---
### 🖼 Screenshots
<img src="assets/images/img1.png" alt="Screenshot of AgriTech WebApp">

---
### 🔮 Future Enhancements
1. Integrate real IoT devices for live field monitoring.
2. Add predictive analytics for crop yield and disease detection.
3. Implement multi-user authentication and role-based access.
4. Enable historical data export to CSV or PDF.

---
### 📄 License
MIT License © 2025 AgriTech Pro

---
### Author
Juliet Asiedu