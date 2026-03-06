import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from backend import create_app, socketio

app = create_app()

if __name__ == '__main__':
    socketio.run(app, debug=True, port=5000)
