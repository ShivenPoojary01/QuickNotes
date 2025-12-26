from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Data structure to hold tasks with titles and dates
tasks = []

@app.route('/')
def home():
    return render_template('index.html')

# GET route for both the Task List and the FullCalendar
@app.route('/get_tasks', methods=['GET'])
def get_tasks():
    return jsonify(tasks)

# Add task with title and date
@app.route('/add_task', methods=['POST'])
def add_task():
    data = request.json
    title = data.get("task")
    date = data.get("date")
    if title and date:
        # FullCalendar requires 'title' and 'start' keys
        tasks.append({"title": title, "start": date})
        return jsonify({"message": "Success"}), 201
    return jsonify({"error": "Invalid data"}), 400

# Delete task by index
@app.route('/delete_task', methods=['POST'])
def delete_task():
    data = request.json
    task_index = data.get("task_id")
    if task_index is not None and 0 <= task_index < len(tasks):
        tasks.pop(task_index)
        return jsonify({"message": "Deleted"}), 200
    return jsonify({"error": "Invalid ID"}), 400

if __name__ == '__main__':
    app.run(debug=True)