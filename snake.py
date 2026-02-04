import random
from collections import deque
from settings import *

class Snake:
    def __init__(self):
        # Initialize snake at center of grid
        start_x = GRID_WIDTH // 2
        start_y = GRID_HEIGHT // 2
        
        # Snake body as deque for O(1) operations
        self.body = deque([(start_x, start_y)])
        self.direction = RIGHT
        self.grow_flag = False
        
    def move(self):
        """Move snake one cell in current direction using deque-like operations"""
        # Calculate new head position
        head_x, head_y = self.body[0]
        dir_x, dir_y = self.direction
        new_head = (head_x + dir_x, head_y + dir_y)
        
        # Insert new head at index 0
        self.body.appendleft(new_head)
        
        # Remove tail unless growth is triggered
        if not self.grow_flag:
            self.body.pop()
        else:
            self.grow_flag = False
    
    def grow(self):
        """Trigger growth on next move"""
        self.grow_flag = True
    
    def change_direction(self, new_direction):
        """Change snake direction, preventing 180-degree turns"""
        # Prevent reversing direction
        if (new_direction[0] * -1, new_direction[1] * -1) != self.direction:
            self.direction = new_direction
    
    def check_self_collision(self):
        """Check if head collides with body segments"""
        head = self.body[0]
        return head in list(self.body)[1:]  # Exclude head from check
    
    def check_boundary_collision(self):
        """Check if head is out of bounds"""
        head_x, head_y = self.body[0]
        return (head_x < 0 or head_x >= GRID_WIDTH or 
                head_y < 0 or head_y >= GRID_HEIGHT)
    
    def draw(self, screen):
        """Render snake on screen"""
        for i, segment in enumerate(self.body):
            x = segment[0] * CELL_SIZE
            y = segment[1] * CELL_SIZE
            
            # Draw head in darker green
            color = DARK_GREEN if i == 0 else GREEN
            pygame.draw.rect(screen, color, (x, y, CELL_SIZE, CELL_SIZE))
            pygame.draw.rect(screen, BLACK, (x, y, CELL_SIZE, CELL_SIZE), 1)
