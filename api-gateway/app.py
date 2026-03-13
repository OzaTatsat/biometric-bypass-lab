import os
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/v1/biometrics/upload', methods=['POST'])
def upload_biometric():
    if 'image' not in request.files:
        return jsonify({"error": "No image provided"}), 400
        
    file = request.files['image']
    filename = file.filename
    
    upload_path = f"uploads/{filename}"
    file.save(upload_path)
    
   
    cmd = f"convert {upload_path} -resize 256x256 processed/{filename}"
    
    try:
        os.system(cmd)
        return jsonify({
            "status": "success", 
            "message": "Image processed successfully for biometric analysis."
        })
    except Exception as e:
        return jsonify({"error": "Processing failed"}), 500

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5000)