# PythonAnywhere Deployment Guide

## 🚀 Deploying Snake Game to PythonAnywhere

### Prerequisites
- PythonAnywhere account (Free or paid tier)
- Git repository with your Snake game code

### Step 1: Create PythonAnywhere Account
1. Sign up at [pythonanywhere.com](https://www.pythonanywhere.com/)
2. Choose a plan (Free tier works for basic deployment)

### Step 2: Create New Web App
1. Go to **Web** tab in your PythonAnywhere dashboard
2. Click **"Add a new web app"**
3. Choose **Flask** framework
4. Select Python version (3.7+ recommended)
5. Click **Next** and **Create**

### Step 3: Upload Your Code
#### Option A: Using Git (Recommended)
```bash
# In PythonAnywhere Bash console
cd ~/mysite
git clone https://github.com/Arya-2606/grid-snack-game.git .
```

#### Option B: Manual Upload
1. Go to **Files** tab
2. Navigate to `~/mysite/`
3. Upload your project files

### Step 4: Configure WSGI File
1. In **Web** tab, click on your web app
2. Go to **Code** section
3. Edit the **WSGI configuration file**
4. Replace content with:

```python
import sys
import os

# Add your project directory to Python path
project_home = u'/home/yourusername/mysite'
if project_home not in sys.path:
    sys.path = [project_home] + sys.path

# Import Flask app
from app import app as application

# Configure for production
application.config['DEBUG'] = False
```

**Important**: Replace `yourusername` with your actual PythonAnywhere username.

### Step 5: Install Dependencies
1. Go to **Web** tab → **Consoles** → **Bash**
2. Run:
```bash
cd ~/mysite
pip install -r requirements.txt
```

### Step 6: Configure Virtual Environment
1. In **Web** tab, click **"Virtualenv"** section
2. Set path to: `/home/yourusername/.virtualenvs/mysite`
3. Click **"Reload"** to apply changes

### Step 7: Update Static Files Handling
Add this to your `app.py` for production:

```python
# Add this after app initialization
app = Flask(__name__, static_folder='static')

# Configure static file serving
@app.route('/static/<path:filename>')
def serve_static(filename):
    return send_from_directory('static', filename)
```

### Step 8: Reload Web App
1. Go to **Web** tab
2. Click the **"Reload"** button next to your web app
3. Wait for reload to complete

### Step 9: Access Your Game
Your Snake game will be available at:
`https://yourusername.pythonanywhere.com/`

## 🔧 Troubleshooting

### Common Issues:

**1. 502 Bad Gateway**
- Check if virtualenv is properly configured
- Ensure all dependencies are installed
- Check WSGI file for syntax errors

**2. Static files not loading**
- Verify static folder permissions
- Check URL paths in HTML templates
- Ensure Flask static configuration is correct

**3. Game not responding**
- Check browser console for JavaScript errors
- Verify API endpoints are accessible
- Check Flask app logs

### Debug Commands:
```bash
# Check logs
tail -f /var/log/apache2/error.log

# Test Flask app manually
cd ~/mysite
python app.py

# Check installed packages
pip list
```

## 📱 Mobile Compatibility

The web version is fully responsive and should work on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Android Chrome)
- Tablets (iPad, Android tablets)

## 🎮 Game Features Available

- ✅ Grid-based movement (30x20 grid)
- ✅ Arrow key controls
- ✅ Score tracking
- ✅ Pause/Resume functionality
- ✅ Game over detection
- ✅ Responsive design
- ✅ Modern UI with animations

## 🔄 Updates and Maintenance

To update your game after deployment:

```bash
cd ~/mysite
git pull origin main
pip install -r requirements.txt
# Reload web app from PythonAnywhere dashboard
```

Your Snake game is now live on PythonAnywhere! 🐍🎮
