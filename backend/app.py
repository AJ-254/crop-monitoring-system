from flask import Flask, send_from_directory
from flask_cors import CORS
from routes.api import api_bp

app = Flask(__name__, static_folder='../frontend', static_url_path='')
CORS(app)

# Register API blueprint
app.register_blueprint(api_bp, url_prefix='/api')

# Serve index.html
@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

# Serve static files (CSS, JS, images)
@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(app.static_folder, path)

if __name__ == "__main__":
    app.run(debug=True)
