# Grid-Based Snake Game Using Pygame

A real-time, grid-based Snake game implemented in Python using the Pygame framework, focusing on event-driven programming, state management, and object-oriented design.

## 🎮 Features

- **Grid-based movement**: All entities are aligned to a fixed spatial resolution (CELL_SIZE) eliminating floating-point drift
- **Modular architecture**: Separation of concerns with independent components for maintainability
- **Deque-based snake movement**: O(1) complexity per update cycle using efficient data structures
- **Collision detection**: Both self-collision and boundary collision with immediate terminal state
- **Fixed timestep loop**: Deterministic behavior across different hardware
- **Low-latency input**: Polling-based keyboard state detection for responsive controls

## 🧩 Architecture

The system is modularized into independent components:

- **`Snake` class**: Handles kinematics, body state, and growth mechanics
- **`Food` class**: Encapsulates stochastic spatial sampling using uniform random distribution
- **`Game` class**: Acts as the controller, managing the game loop, collision logic, and score state
- **`main.py`**: Entry point, initializing the rendering context and enforcing frame timing

## 🚀 Getting Started

### Prerequisites

- Python 3.7+
- Pygame 2.5.2+

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd snack_game
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

### Running the Game

```bash
python main.py
```

## 🎯 How to Play

- Use **arrow keys** to control the snake direction
- Eat the red food to grow and increase your score
- Avoid hitting walls or your own body
- Press **SPACE** to restart after game over

## 🧪 Technical Concepts Demonstrated

- Event-driven architecture
- Discrete simulation systems
- Deterministic game loops
- Vector-based motion
- Collision detection on uniform grids
- Object-oriented programming
- Real-time rendering pipeline

## 📁 Project Structure

```
snack_game/
├── main.py          # Entry point and rendering context
├── game.py          # Game controller and main loop
├── snake.py         # Snake entity with deque-based movement
├── food.py          # Food entity with random positioning
├── settings.py      # Game constants and configuration
├── requirements.txt # Python dependencies
└── README.md       # Project documentation
```

## 🎮 Controls

| Key | Action |
|-----|--------|
| ↑   | Move Up |
| ↓   | Move Down |
| ←   | Move Left |
| →   | Move Right |
| SPACE | Restart (when game over) |

## 📊 Game Configuration

- **Grid Size**: 30x20 cells
- **Cell Size**: 20 pixels
- **Screen Resolution**: 600x400 pixels
- **Frame Rate**: 10 FPS (fixed timestep)
- **Initial Snake Length**: 1 segment

## 🔧 Development

The game uses a grid-based coordinate system where:
- All positions are integer grid coordinates
- Collision detection uses exact coordinate matching
- Movement is discrete and deterministic

This approach simplifies game logic and ensures consistent behavior across different systems.

## 📄 License

This project is open source and available under the MIT License.
