from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..models.task import Task
from ..models.project import Project
from .. import db

bp = Blueprint('tasks', __name__)

@bp.route('/project/<int:project_id>', methods=['GET'])
@jwt_required()
def get_project_tasks(project_id):
    user_id = get_jwt_identity()
    project = Project.query.get_or_404(project_id)
    
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    tasks = Task.query.filter_by(project_id=project_id).all()
    return jsonify({'tasks': [t.to_dict() for t in tasks]}), 200

@bp.route('/', methods=['GET'])
@jwt_required()
def get_all_user_tasks():
    user_id = get_jwt_identity()
    # Fetch all projects owned by user
    projects = Project.query.filter_by(owner_id=user_id).all()
    project_ids = [p.id for p in projects]
    
    # Fetch tasks belonging to those projects, or assigned to the user
    # Simplified approach: fetch by project_ids
    tasks = Task.query.filter(Task.project_id.in_(project_ids) | (Task.assigned_user == user_id)).all()
    
    return jsonify({'tasks': [t.to_dict() for t in tasks]}), 200

@bp.route('/', methods=['POST'])
@jwt_required()
def create_task():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data or not data.get('title') or not data.get('project_id'):
        return jsonify({'message': 'Title and project_id are required'}), 400
        
    project = Project.query.get_or_404(data['project_id'])
    
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    import datetime
    due_date_obj = None
    if data.get('due_date'):
        try:
            # HTML input type="date" returns YYYY-MM-DD
            due_date_obj = datetime.datetime.strptime(data['due_date'], '%Y-%m-%d')
        except ValueError:
            return jsonify({'message': 'Invalid due_date format, YYYY-MM-DD expected'}), 400

    new_task = Task(
        title=data['title'],
        description=data.get('description', ''),
        priority=data.get('priority', 'Medium'),
        status=data.get('status', 'To Do'),
        project_id=project.id,
        due_date=due_date_obj,
        assigned_user=data.get('assigned_user')
    )
    
    db.session.add(new_task)
    db.session.commit()
    
    return jsonify({'message': 'Task created successfully', 'task': new_task.to_dict()}), 201

@bp.route('/<int:task_id>', methods=['PUT'])
@jwt_required()
def update_task(task_id):
    user_id = get_jwt_identity()
    task = Task.query.get_or_404(task_id)
    project = Project.query.get(task.project_id)
    
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    data = request.get_json()
    if 'title' in data:
        task.title = data['title']
    if 'description' in data:
        task.description = data['description']
    if 'priority' in data:
        task.priority = data['priority']
    if 'status' in data:
        task.status = data['status']
    if 'assigned_user' in data:
        task.assigned_user = data['assigned_user']
        
    db.session.commit()
    return jsonify({'task': task.to_dict()}), 200

@bp.route('/<int:task_id>', methods=['DELETE'])
@jwt_required()
def delete_task(task_id):
    user_id = get_jwt_identity()
    task = Task.query.get_or_404(task_id)
    project = Project.query.get(task.project_id)
    
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    db.session.delete(task)
    db.session.commit()
    return jsonify({'message': 'Task deleted successfully'}), 200
