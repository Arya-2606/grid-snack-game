import random
from settings import *

class Food:
    def __init__(self):
        """Initialize food with random position using uniform random distribution"""
        self.position = self.generate_random_position()
    
    def generate_random_position(self):
        """Generate random grid coordinates using uniform random distribution"""
        x = random.randint(0, GRID_WIDTH - 1)
        y = random.randint(0, GRID_HEIGHT - 1)
        return (x, y)
    
    def respawn(self, snake_body):
        """Respawn food at new position avoiding snake body"""
        # Generate new position until it doesn't overlap with snake
        while True:
            new_position = self.generate_random_position()
            if new_position not in snake_body:
                self.position = new_position
                break
    
    def draw(self, screen):
        """Render food on screen"""
        x = self.position[0] * CELL_SIZE
        y = self.position[1] * CELL_SIZE
        pygame.draw.rect(screen, RED, (x, y, CELL_SIZE, CELL_SIZE))
        pygame.draw.rect(screen, BLACK, (x, y, CELL_SIZE, CELL_SIZE), 1)
