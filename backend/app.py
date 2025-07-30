from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return jsonify({"message": "Faculty Management Module Backend API"})

# Example endpoint for dashboard metrics
@app.route('/api/metrics')
def metrics():
    return jsonify({
        "active_faculty": 42,
        "pending_leaves": 3,
        "upcoming_fdps": 2
    })

if __name__ == '__main__':
    app.run(debug=True)
