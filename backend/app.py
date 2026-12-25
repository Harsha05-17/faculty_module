from flask import Flask, jsonify

app = Flask(__name__)


@app.after_request
def add_security_headers(response):
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "no-referrer")
    if request_path_is_api(response):
        response.headers.setdefault("Cache-Control", "no-store")
    return response


def request_path_is_api(response):
    # The API returns demonstration metrics; do not cache these responses.
    return response.content_type == "application/json"


@app.get("/")
def index():
    return jsonify({"message": "Faculty Management Module Backend API"})


@app.get("/api/metrics")
def metrics():
    return jsonify(
        {
            "active_faculty": 42,
            "pending_leaves": 3,
            "upcoming_fdps": 2,
            "data_status": "synthetic_demo",
        }
    )


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
