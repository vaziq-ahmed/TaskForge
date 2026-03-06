from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..models.project import Project
from ..models.user import User
from .. import db

bp = Blueprint('projects', __name__)

@bp.route('/', methods=['GET'])
@jwt_required()
def get_projects():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    # Simple logic: users can see projects they own. 
    # In a full app, we'd also check team membership.
    owned_projects = Project.query.filter_by(owner_id=user.id).all()
    
    return jsonify({
        'projects': [p.to_dict() for p in owned_projects]
    }), 200

@bp.route('/', methods=['POST'])
@jwt_required()
def create_project():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    data = request.get_json()
    if not data or not data.get('title'):
        return jsonify({'message': 'Title is required'}), 400
        
    new_project = Project(
        title=data['title'],
        description=data.get('description', ''),
        owner_id=user.id
    )
    
    db.session.add(new_project)
    db.session.commit()
    
    return jsonify({
        'message': 'Project created successfully',
        'project': new_project.to_dict()
    }), 201

@bp.route('/<int:project_id>', methods=['GET'])
@jwt_required()
def get_project(project_id):
    user_id = get_jwt_identity()
    project = Project.query.get_or_404(project_id)
    
    # Simple ownership check
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    return jsonify({'project': project.to_dict()}), 200

@bp.route('/<int:project_id>', methods=['PUT'])
@jwt_required()
def update_project(project_id):
    user_id = get_jwt_identity()
    project = Project.query.get_or_404(project_id)
    
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    data = request.get_json()
    if 'title' in data:
        project.title = data['title']
    if 'description' in data:
        project.description = data['description']
    if 'progress' in data:
        project.progress = data['progress']
        
    db.session.commit()
    return jsonify({'project': project.to_dict()}), 200

@bp.route('/<int:project_id>', methods=['DELETE'])
@jwt_required()
def delete_project(project_id):
    user_id = get_jwt_identity()
    project = Project.query.get_or_404(project_id)
    
    if str(project.owner_id) != str(user_id):
        return jsonify({'message': 'Unauthorized'}), 403
        
    db.session.delete(project)
    db.session.commit()
    return jsonify({'message': 'Project deleted successfully'}), 200
