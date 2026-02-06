from flask import Flask, render_template, jsonify, request
import random

app = Flask(__name__)

# Game configuration (matching original settings)
CELL_SIZE = 20
GRID_WIDTH = 30
GRID_HEIGHT = 20
SCREEN_WIDTH = CELL_SIZE * GRID_WIDTH
SCREEN_HEIGHT = CELL_SIZE * GRID_HEIGHT
FPS = 10

# Direction vectors
DIRECTIONS = {
    'UP': (0, -1),
    'DOWN': (0, 1),
    'LEFT': (-1, 0),
    'RIGHT': (1, 0)
}

@app.route('/')
def index():
    """Serve the main game page"""
    return render_template('index.html')

@app.route('/api/game/config')
def get_game_config():
    """Return game configuration for frontend"""
    return jsonify({
        'CELL_SIZE': CELL_SIZE,
        'GRID_WIDTH': GRID_WIDTH,
        'GRID_HEIGHT': GRID_HEIGHT,
        'SCREEN_WIDTH': SCREEN_WIDTH,
        'SCREEN_HEIGHT': SCREEN_HEIGHT,
        'FPS': FPS,
        'DIRECTIONS': DIRECTIONS
    })

@app.route('/api/game/highscore', methods=['GET', 'POST'])
def highscore():
    """Handle high score operations"""
    if request.method == 'POST':
        # In a real application, you'd save this to a database
        data = request.get_json()
        score = data.get('score', 0)
        # For now, just return the score
        return jsonify({'success': True, 'score': score})
    
    # GET request - return current high score
    # In a real app, you'd fetch from database
    return jsonify({'highscore': 0})

@app.route('/api/health')
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'game': 'snake-web'})

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    # Local development
    app.run(debug=True, host='0.0.0.0', port=5000)
else:
    # Production configuration
    app.config['DEBUG'] = False
