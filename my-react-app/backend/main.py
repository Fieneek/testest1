from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

cats = [
    {"name": "Мурчик", "age": 2},
    {"name": "Барсик", "age": 4},
    {"name": "Мурка", "age": 10},
    {"name": "Мявчик", "age": 5},
]


@app.get("/cats")
def get_cats():
    return jsonify(cats)


@app.post("/cats")
def add_cat():
    data = request.get_json() or {}
    new_cat = {
        "name": str(data.get("name", "")).strip(),
        "age": int(data.get("age", 0)),
    }
    cats.append(new_cat)
    return jsonify(new_cat), 201


if __name__ == "__main__":
    app.run(debug=True, port=5001)
