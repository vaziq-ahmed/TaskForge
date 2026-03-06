from .. import socketio
from flask_socketio import emit, join_room, leave_room
from flask import request

@socketio.on('connect')
def handle_connect():
    print(f"Client connected: {request.sid}")

@socketio.on('disconnect')
def handle_disconnect():
    print(f"Client disconnected: {request.sid}")

@socketio.on('join_project')
def handle_join_project(data):
    project_id = data.get('project_id')
    if project_id:
        room = f"project_{project_id}"
        join_room(room)
        emit('user_joined', {'message': 'A new user joined the board.'}, room=room)

@socketio.on('leave_project')
def handle_leave_project(data):
    project_id = data.get('project_id')
    if project_id:
        room = f"project_{project_id}"
        leave_room(room)

@socketio.on('task_updated')
def handle_task_update(data):
    project_id = data.get('project_id')
    task = data.get('task')
    if project_id and task:
        room = f"project_{project_id}"
        # Broadcast to everyone else in the room
        emit('task_changed', {'task': task}, room=room, include_self=False)
