from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_socketio import SocketIO
from flask_mail import Mail
from flask_cors import CORS
from .config import Config

db = SQLAlchemy()
jwt = JWTManager()
socketio = SocketIO(cors_allowed_origins="*")
mail = Mail()
cors = CORS()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    db.init_app(app)
    jwt.init_app(app)
    socketio.init_app(app)
    mail.init_app(app)
    # Allow credentials and specific origins for local development
    cors.init_app(app, resources={r"/api/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000"]}}, supports_credentials=True)

    # Register Blueprints
    from .routes import auth, projects, tasks
    app.register_blueprint(auth.bp, url_prefix='/api/auth')
    app.register_blueprint(projects.bp, url_prefix='/api/projects')
    app.register_blueprint(tasks.bp, url_prefix='/api/tasks')

    # Register Sockets
    from .sockets import events

    with app.app_context():
        # import models to assure they're known to SQLAlchemy
        from . import models
        db.create_all()

    return app
