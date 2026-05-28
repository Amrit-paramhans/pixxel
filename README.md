# PixxelAI Website

A premium, modern hospital operations platform website built with Vanilla HTML, CSS, and Three.js.

## How to Run

Since this is a static website, you can run it in a few simple ways:

### Option 1: Simple Local Server (Recommended)
If you have Python installed (which is common on Windows):
1. Open a terminal in this folder.
2. Run:
   ```bash
   python -m http.server
   ```
3. Open your browser to `http://localhost:8000`.

### Option 2: VS Code Live Server
If you use VS Code:
1. Install the "Live Server" extension.
2. Right-click `index.html` and choose "Open with Live Server".

### Option 3: Direct File Open
You can simply double-click `index.html` to open it in your browser. 
*Note: Some security restrictions in browsers might block loading local 3D assets/textures if we added any, but since our Three.js scene is procedural, this should work fine.*

## Project Structure
- `index.html`: Homepage (Hero, 3D Scene).
- `services.html`, `healthcare.html`, `about.html`, `contact.html`: Inner pages.
- `css/`: Contains all styles (Variables, Global, Layout, Components).
- `js/`: Contains `main.js` (interactions) and `scene.js` (3D background).
