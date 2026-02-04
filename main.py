import pygame
from game import Game
from settings import *

def main():
    """Entry point - initialize rendering context and enforce frame timing"""
    # Initialize Pygame and create display
    pygame.init()
    screen = pygame.display.set_mode((SCREEN_WIDTH, SCREEN_HEIGHT))
    pygame.display.set_caption("Grid-Based Snake Game")
    
    # Create game instance and start game loop
    game = Game()
    game.run(screen)

if __name__ == "__main__":
    main()
