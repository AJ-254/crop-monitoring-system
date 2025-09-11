// ------------------------------
// Global Chart Variables
// ------------------------------
let sensorChart, healthChart;

// ------------------------------
// Initialize Charts with Gradients
// ------------------------------
function initCharts() {
    const sensorCtx = document.getElementById('sensorChart').getContext('2d');
    const sensorGradient1 = sensorCtx.createLinearGradient(0, 0, 0, 150);
    sensorGradient1.addColorStop(0, 'rgba(0,121,107,0.6)');
    sensorGradient1.addColorStop(1, 'rgba(169, 240, 230, 0.6)');

    const sensorGradient2 = sensorCtx.createLinearGradient(0, 0, 0, 150);
    sensorGradient2.addColorStop(0, 'rgba(85,139,47,0.6)');
    sensorGradient2.addColorStop(1, 'rgba(185, 247, 141, 0.6)');

    const sensorGradient3 = sensorCtx.createLinearGradient(0, 0, 0, 150);
    sensorGradient3.addColorStop(0, 'rgba(95, 0, 247, 0.66)');
    sensorGradient3.addColorStop(1, 'rgba(214, 199, 238, 0.66)');

    sensorChart = new Chart(sensorCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'Soil Moisture (%)',
                    data: [],
                    borderColor: 'rgba(0,121,107,0.6)',
                    backgroundColor: sensorGradient1,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Soil pH',
                    data: [],
                    borderColor: 'rgba(85,139,47,0.6)',
                    backgroundColor: sensorGradient2,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Light Intensity (lux)',
                    data: [],
                    borderColor: 'rgba(95, 0, 247, 0.66)',
                    backgroundColor: sensorGradient3,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: { 
                legend: { 
                    position: 'bottom',
                    labels: { color: '#000000ff', font: { weight: 'normal' } }
                } 
            },
            scales: { 
                y: { beginAtZero: true, ticks: { color: '#000000ff' } },
                x: { ticks: { color: '#000000ff' } }
            }
        }
    });

    // Crop Health Bar Chart
    const healthCtx = document.getElementById('healthChart').getContext('2d');
    const barGradient1 = healthCtx.createLinearGradient(0, 0, 0, 150);
    barGradient1.addColorStop(0, '#00796b');
    barGradient1.addColorStop(1, '#004d40');

    const barGradient2 = healthCtx.createLinearGradient(0, 0, 0, 150);
    barGradient2.addColorStop(0, '#558b2f');
    barGradient2.addColorStop(1, '#33691e');

    const barGradient3 = healthCtx.createLinearGradient(0, 0, 0, 150);
    barGradient3.addColorStop(0, '#8826a6ff');
    barGradient3.addColorStop(1, '#4d0079ff');

    healthChart = new Chart(healthCtx, {
        type: 'bar',
        data: {
            labels: ['Overall Health', 'Growth Rate', 'Disease Risk'],
            datasets: [{
                label: 'Crop Metrics',
                data: [85, 70, 15], // placeholder
                backgroundColor: [barGradient1, barGradient2, barGradient3]
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { 
                y: { beginAtZero: true, max: 100, ticks: { color: '#000000ff' } },
                x: { ticks: { color: '#000000ff' } }
            }
        }
    });
}

// ------------------------------
// Update Charts Dynamically
// ------------------------------
function updateCharts(sensorData, healthData) {
    if(sensorChart){
        if(sensorChart.data.labels.length > 10){
            sensorChart.data.labels.shift();
            sensorChart.data.datasets.forEach(ds => ds.data.shift());
        }
        sensorChart.data.labels.push(new Date().toLocaleTimeString());
        sensorChart.data.datasets[0].data.push(sensorData.soilMoisture);
        sensorChart.data.datasets[1].data.push(sensorData.soilPh);
        sensorChart.data.datasets[2].data.push(sensorData.lightIntensity);
        sensorChart.update();
    }

    if(healthChart){
        healthChart.data.datasets[0].data = [
            healthData.overallHealth,
            healthData.growthRate,
            healthData.diseaseRisk
        ];
        healthChart.update();
    }
}

// ------------------------------
// Add Table Row for Sensor History
// ------------------------------
function addSensorTableRow(data){
    const tbody = document.getElementById('sensorTableBody');
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${new Date().toLocaleTimeString()}</td>
        <td>${data.soilMoisture}%</td>
        <td>${data.soilPh}</td>
        <td>${data.lightIntensity}</td>
        <td>${data.nutrients}</td>
    `;
    tbody.appendChild(tr);
    if(tbody.rows.length > 10) tbody.deleteRow(0);
}

// ------------------------------
// Update Dashboard Data
// ------------------------------
async function updateDashboard() {
    try {
        const sensorsRes = await fetch('/api/sensors');
        const sensors = await sensorsRes.json();
        const latest = sensors[0];
        document.getElementById('soilMoisture').textContent = latest.soilMoisture + '%';
        document.getElementById('soilPh').textContent = latest.soilPh;
        document.getElementById('lightIntensity').textContent = latest.lightIntensity + ' lux';
        document.getElementById('nutrients').textContent = latest.nutrients;

        addSensorTableRow(latest);

        const pestRes = await fetch('/api/pest');
        const pest = await pestRes.json();
        const overallHealth = Math.floor(Math.random()*20 + 80);
        const growthRate = Math.floor(Math.random()*100);
        const diseaseRisk = Math.floor(Math.random()*100);

        document.getElementById('overallHealth').textContent = overallHealth + '%';
        document.getElementById('growthRate').textContent = ['Slow','Normal','Fast'][Math.floor(Math.random()*3)];
        document.getElementById('diseaseRisk').textContent = pest.risk;

        updateCharts({
            soilMoisture: latest.soilMoisture,
            soilPh: latest.soilPh,
            lightIntensity: latest.lightIntensity
        },{
            overallHealth: overallHealth,
            growthRate: growthRate,
            diseaseRisk: diseaseRisk
        });

        const weatherRes = await fetch('/api/weather');
        const weather = await weatherRes.json();
        if(weather.main){
            document.getElementById('temperature').textContent = weather.main.temp + '°C';
            document.getElementById('humidity').textContent = weather.main.humidity + '%';
            document.getElementById('windSpeed').textContent = weather.wind.speed + ' m/s';
            document.getElementById('precipitation').textContent = weather.rain ? weather.rain['1h'] + ' mm' : '0 mm';
        }

    } catch (err) {
        console.error(err);
    }
}

// ------------------------------
// Button Actions
// ------------------------------
function refreshDashboard() {
    updateDashboard();
    alert('Dashboard refreshed! 📊');
}

async function triggerIrrigation() {
    const field = document.getElementById('fieldSelect').value;
    const res = await fetch('/api/irrigation', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({field})
    });
    const data = await res.json();
    alert(data.message);
}

// ------------------------------
// Crop Management (New)
// ------------------------------
async function loadCrops() {
    const res = await fetch('/api/crops');
    const crops = await res.json();
    const cropList = document.getElementById('cropList');
    cropList.innerHTML = '';
    crops.forEach(crop => {
        const li = document.createElement('li');
        li.textContent = crop.name;
        cropList.appendChild(li);
    });
}

async function addCrop() {
    const cropName = document.getElementById('cropInput').value.trim();
    if(!cropName) return alert("Please enter a crop name!");
    const res = await fetch('/api/crops', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({name: cropName})
    });
    const data = await res.json();
    alert(data.message);
    document.getElementById('cropInput').value = '';
    loadCrops();
}

// ------------------------------
// Initialize Everything
// ------------------------------
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    updateDashboard();
    loadCrops();
    setInterval(updateDashboard, 10000);
});
