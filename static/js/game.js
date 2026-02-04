// Grid-based Snake Game - Web Version
class SnakeGame {
    constructor() {
        // Grid configuration
        this.CELL_SIZE = 20;
        this.GRID_WIDTH = 30;
        this.GRID_HEIGHT = 20;
        this.CANVAS_WIDTH = this.CELL_SIZE * this.GRID_WIDTH;
        this.CANVAS_HEIGHT = this.CELL_SIZE * this.GRID_HEIGHT;
        
        // Game state
        this.snake = [];
        this.direction = { x: 1, y: 0 }; // Start moving right
        this.nextDirection = { x: 1, y: 0 };
        this.food = null;
        this.score = 0;
        this.gameState = 'ready'; // ready, running, paused, gameover
        this.growFlag = false;
        
        // Timing
        this.FPS = 10;
        this.lastTime = 0;
        this.accumulator = 0;
        this.stepTime = 1000 / this.FPS;
        
        // Canvas setup
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = this.CANVAS_WIDTH;
        this.canvas.height = this.CANVAS_HEIGHT;
        
        // UI elements
        this.scoreElement = document.getElementById('score');
        this.statusElement = document.getElementById('status');
        
        // Colors
        this.COLORS = {
            BLACK: '#000000',
            WHITE: '#FFFFFF',
            GREEN: '#00FF00',
            DARK_GREEN: '#00C800',
            RED: '#FF0000',
            GRAY: '#808080'
        };
        
        this.init();
    }
    
    init() {
        this.resetGame();
        this.setupEventListeners();
        this.gameLoop();
    }
    
    resetGame() {
        // Initialize snake at center
        const startX = Math.floor(this.GRID_WIDTH / 2);
        const startY = Math.floor(this.GRID_HEIGHT / 2);
        this.snake = [{ x: startX, y: startY }];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.score = 0;
        this.growFlag = false;
        this.gameState = 'ready';
        
        this.generateFood();
        this.updateUI();
    }
    
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Button controls
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetGame());
    }
    
    handleKeyPress(e) {
        if (e.key === ' ') {
            e.preventDefault();
            if (this.gameState === 'ready' || this.gameState === 'gameover') {
                this.startGame();
            }
            return;
        }
        
        if (e.key === 'p' || e.key === 'P') {
            this.togglePause();
            return;
        }
        
        if (this.gameState !== 'running') return;
        
        // Direction controls - prevent 180-degree turns
        switch(e.key) {
            case 'ArrowUp':
                if (this.direction.y === 0) {
                    this.nextDirection = { x: 0, y: -1 };
                }
                break;
            case 'ArrowDown':
                if (this.direction.y === 0) {
                    this.nextDirection = { x: 0, y: 1 };
                }
                break;
            case 'ArrowLeft':
                if (this.direction.x === 0) {
                    this.nextDirection = { x: -1, y: 0 };
                }
                break;
            case 'ArrowRight':
                if (this.direction.x === 0) {
                    this.nextDirection = { x: 1, y: 0 };
                }
                break;
        }
    }
    
    startGame() {
        if (this.gameState === 'gameover') {
            this.resetGame();
        }
        this.gameState = 'running';
        this.updateUI();
    }
    
    togglePause() {
        if (this.gameState === 'running') {
            this.gameState = 'paused';
        } else if (this.gameState === 'paused') {
            this.gameState = 'running';
        }
        this.updateUI();
    }
    
    gameLoop(currentTime = 0) {
        requestAnimationFrame((time) => this.gameLoop(time));
        
        // Fixed timestep for deterministic behavior
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        this.accumulator += deltaTime;
        
        while (this.accumulator >= this.stepTime) {
            this.update();
            this.accumulator -= this.stepTime;
        }
        
        this.render();
    }
    
    update() {
        if (this.gameState !== 'running') return;
        
        // Update direction
        this.direction = { ...this.nextDirection };
        
        // Move snake
        const head = { ...this.snake[0] };
        head.x += this.direction.x;
        head.y += this.direction.y;
        
        // Insert new head
        this.snake.unshift(head);
        
        // Remove tail unless growing
        if (!this.growFlag) {
            this.snake.pop();
        } else {
            this.growFlag = false;
        }
        
        // Check collisions
        if (this.checkBoundaryCollision() || this.checkSelfCollision()) {
            this.gameState = 'gameover';
            this.updateUI();
            return;
        }
        
        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.growFlag = true;
            this.score++;
            this.generateFood();
            this.updateUI();
        }
    }
    
    checkBoundaryCollision() {
        const head = this.snake[0];
        return head.x < 0 || head.x >= this.GRID_WIDTH || 
               head.y < 0 || head.y >= this.GRID_HEIGHT;
    }
    
    checkSelfCollision() {
        const head = this.snake[0];
        return this.snake.slice(1).some(segment => 
            segment.x === head.x && segment.y === head.y
        );
    }
    
    generateFood() {
        do {
            this.food = {
                x: Math.floor(Math.random() * this.GRID_WIDTH),
                y: Math.floor(Math.random() * this.GRID_HEIGHT)
            };
        } while (this.snake.some(segment => 
            segment.x === this.food.x && segment.y === this.food.y
        ));
    }
    
    render() {
        // Clear canvas
        this.ctx.fillStyle = this.COLORS.BLACK;
        this.ctx.fillRect(0, 0, this.CANVAS_WIDTH, this.CANVAS_HEIGHT);
        
        // Draw grid lines (optional, for visual clarity)
        this.drawGrid();
        
        // Draw snake
        this.snake.forEach((segment, index) => {
            const x = segment.x * this.CELL_SIZE;
            const y = segment.y * this.CELL_SIZE;
            
            // Head in darker green
            this.ctx.fillStyle = index === 0 ? this.COLORS.DARK_GREEN : this.COLORS.GREEN;
            this.ctx.fillRect(x, y, this.CELL_SIZE, this.CELL_SIZE);
            
            // Border
            this.ctx.strokeStyle = this.COLORS.WHITE;
            this.ctx.strokeRect(x, y, this.CELL_SIZE, this.CELL_SIZE);
        });
        
        // Draw food
        if (this.food) {
            const x = this.food.x * this.CELL_SIZE;
            const y = this.food.y * this.CELL_SIZE;
            
            this.ctx.fillStyle = this.COLORS.RED;
            this.ctx.fillRect(x, y, this.CELL_SIZE, this.CELL_SIZE);
            
            this.ctx.strokeStyle = this.COLORS.WHITE;
            this.ctx.strokeRect(x, y, this.CELL_SIZE, this.CELL_SIZE);
        }
        
        // Draw game over overlay
        if (this.gameState === 'gameover') {
            this.drawGameOver();
        }
    }
    
    drawGrid() {
        this.ctx.strokeStyle = this.COLORS.GRAY;
        this.ctx.lineWidth = 0.5;
        
        for (let x = 0; x <= this.GRID_WIDTH; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * this.CELL_SIZE, 0);
            this.ctx.lineTo(x * this.CELL_SIZE, this.CANVAS_HEIGHT);
            this.ctx.stroke();
        }
        
        for (let y = 0; y <= this.GRID_HEIGHT; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * this.CELL_SIZE);
            this.ctx.lineTo(this.CANVAS_WIDTH, y * this.CELL_SIZE);
            this.ctx.stroke();
        }
    }
    
    drawGameOver() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        this.ctx.fillRect(0, 0, this.CANVAS_WIDTH, this.CANVAS_HEIGHT);
        
        this.ctx.fillStyle = this.COLORS.WHITE;
        this.ctx.font = 'bold 36px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', this.CANVAS_WIDTH / 2, this.CANVAS_HEIGHT / 2 - 20);
        
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Final Score: ${this.score}`, this.CANVAS_WIDTH / 2, this.CANVAS_HEIGHT / 2 + 20);
        
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Press SPACE to restart', this.CANVAS_WIDTH / 2, this.CANVAS_HEIGHT / 2 + 50);
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        
        switch(this.gameState) {
            case 'ready':
                this.statusElement.textContent = 'Press SPACE to start';
                this.statusElement.style.color = '#e74c3c';
                break;
            case 'running':
                this.statusElement.textContent = 'Game Running';
                this.statusElement.style.color = '#27ae60';
                break;
            case 'paused':
                this.statusElement.textContent = 'Paused';
                this.statusElement.style.color = '#f39c12';
                break;
            case 'gameover':
                this.statusElement.textContent = 'Game Over!';
                this.statusElement.style.color = '#e74c3c';
                break;
        }
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});
