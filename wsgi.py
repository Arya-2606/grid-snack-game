import sys
import os

# Add the project directory to the Python path
project_home = u'/home/yourusername/mysite'  # Replace with your actual path
if project_home not in sys.path:
    sys.path = [project_home] + sys.path

# Import the Flask app
from app import app as application

# Configure for production
application.config['DEBUG'] = False
