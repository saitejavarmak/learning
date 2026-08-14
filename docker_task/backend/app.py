from business import get_data
from flask import Flask, jsonify, request

app = Flask(__name__)

@app.route('/')
def home():
    return("Hi! welcome to the Flask app.")

@app.route('/api', methods=['GET'])
def api():
    data = get_data()
    data = {
        "data" :data
    }
    return jsonify(data)

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    print(data)  # Print the received data to the console for debugging
    # Process the registration data
    return jsonify({"message": "Registration successful", "username": data.get("username")}), 201

if __name__ == '__main__':
    app.run(port=5000,host="0.0.0.0", debug=True)