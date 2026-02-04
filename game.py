import pygame
from snake import Snake
from food import Food
from settings import *

class Game:
    def __init__(self):
        """Initialize game controller with snake, food, and score state"""
        self.snake = Snake()
        self.food = Food()
        self.score = 0
        self.state = RUNNING
        self.clock = pygame.time.Clock()
        
        # Ensure food doesn't spawn on snake initially
        self.food.respawn(list(self.snake.body))
    
    def handle_input(self):
        """Process polling-based keyboard state detection"""
        keys = pygame.key.get_pressed()
        
        if keys[pygame.K_UP]:
            self.snake.change_direction(UP)
        elif keys[pygame.K_DOWN]:
            self.snake.change_direction(DOWN)
        elif keys[pygame.K_LEFT]:
            self.snake.change_direction(LEFT)
        elif keys[pygame.K_RIGHT]:
            self.snake.change_direction(RIGHT)
    
    def update(self):
        """Update game state including movement and collision detection"""
        if self.state != RUNNING:
            return
        
        # Move snake
        self.snake.move()
        
        # Check collisions
        if self.snake.check_boundary_collision() or self.snake.check_self_collision():
            self.state = GAME_OVER
            return
        
        # Check food collision
        snake_head = self.snake.body[0]
        if snake_head == self.food.position:
            self.snake.grow()
            self.score += 1
            self.food.respawn(list(self.snake.body))
    
    def draw(self, screen):
        """Render all game entities"""
        screen.fill(BLACK)
        
        # Draw game entities
        self.snake.draw(screen)
        self.food.draw(screen)
        
        # Draw score
        font = pygame.font.Font(None, 36)
        score_text = font.render(f"Score: {self.score}", True, WHITE)
        screen.blit(score_text, (10, 10))
        
        # Draw game over message
        if self.state == GAME_OVER:
            game_over_text = font.render("GAME OVER! Press SPACE to restart", True, WHITE)
            text_rect = game_over_text.get_rect(center=(SCREEN_WIDTH//2, SCREEN_HEIGHT//2))
            screen.blit(game_over_text, text_rect)
    
    def reset(self):
        """Reset game to initial state"""
        self.snake = Snake()
        self.food = Food()
        self.score = 0
        self.state = RUNNING
        self.food.respawn(list(self.snake.body))
    
    def run(self, screen):
        """Main game loop with fixed timestep"""
        running = True
        
        while running:
            # Handle events
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False
                elif event.type == pygame.KEYDOWN:
                    if event.key == pygame.K_SPACE and self.state == GAME_OVER:
                        self.reset()
            
            # Handle continuous input
            self.handle_input()
            
            # Update game state
            self.update()
            
            # Render
            self.draw(screen)
            pygame.display.flip()
            
            # Fixed timestep for deterministic behavior
            self.clock.tick(FPS)
        
        pygame.quit()
