# 💬 Slate - ChatGPT-Style Dark Mode AI Assistant

A **ChatGPT-inspired dark mode AI interface** that perfectly replicates the user experience of leading AI platforms. Features authentic ChatGPT styling, professional dark theme, interactive suggestion cards, and all the functionalities users expect from premium AI assistants.

## ✨ **Features**

### 🌙 **Authentic Dark Mode**
- **ChatGPT-inspired dark theme** with perfect color balance
- **Professional gray backgrounds** and text contrast
- **Authentic message bubble styling** matching ChatGPT exactly
- **Dark mode scrollbars** and UI elements
- **Consistent dark palette** throughout the interface

### 💬 **Interactive Experience**
- **Suggestion cards** like ChatGPT's initial screen
- **Clickable prompts** that populate the input automatically
- **Professional message bubbles** with proper spacing
- **Voice input/output** with ChatGPT-style indicators
- **File upload interface** matching modern AI platforms

### 🎨 **Professional Design System**
- **ChatGPT color scheme** - dark backgrounds, light text, green accents
- **Authentic typography** matching ChatGPT's font choices
- **Proper spacing and layout** like professional AI platforms
- **Consistent UI patterns** users recognize and trust
- **Responsive design** that works on all devices

### 🎯 **Complete Functionality**
- **Text conversations** with Slate AI assistant
- **Voice input/output** for hands-free interaction
- **File upload support** for document analysis
- **Code syntax highlighting** with copy functionality
- **Chat history management** with sidebar navigation
- **Model information display** showing Slate 1.0
- **Smart new chat logic** - doesn't create unnecessary empty chats
- **Auto chat naming** - titles generated from first message
- **Smart chat saving** - only saves chats with actual conversations
- **Collapsible sidebar** - toggle sidebar visibility on desktop and mobile
- **Smart auto-resizing input** - grows vertically, scrolls when max height reached (hidden scrollbar)

### 🛠️ **Technical Excellence**
- **Clean CSS architecture** with semantic class names
- **Responsive grid layouts** for perfect alignment
- **Smooth animations** with proper easing curves
- **Accessibility compliant** with proper focus management
- **Performance optimized** for fast loading and interaction
- **Cross-browser compatible** with modern CSS standards

## Project Structure

```
ai-agent/
├── backend/          # Node.js Express server
│   ├── server.js     # Main server file with API endpoints
│   └── package.json
├── frontend/         # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Message.jsx
│   │   │   └── MessageInput.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Setup

### Prerequisites
- Node.js (v14 or higher) - Download from https://nodejs.org/
- npm (comes with Node.js)

### Quick Start - Premium Experience

**🚀 Option 1: Premium Launch (Recommended)**
Double-click `START-PREMIUM.bat` for the ultimate experience! This premium launcher:
- ✨ Displays world-class feature overview
- 🎯 Auto-starts both servers with error handling
- 🌟 Provides beautiful launch experience
- 💎 Optimized for the premium interface

**⚡ Option 2: Simple Batch (Most Reliable)**
Double-click `start-simple.bat` - Simple and reliable startup.

**🔧 Option 3: Manual Batch**
Double-click `start-manual.bat` - Manual step-by-step startup.

**🔍 Option 4: Check Setup**
Run `node check-setup.js` to verify everything is installed correctly.

**🧹 Option 5: Clean Demo**
Run `DEMO-CLEAN.ps1` to see the clean professional features.

**💻 Option 6: Manual Setup**
1. Open two terminal/command prompt windows

2. In the first window (for backend):
   ```
   cd backend
   npm install
   npm start
   ```
   Backend will run on http://localhost:3001

3. In the second window (for frontend):
   ```
   cd frontend
   npm install
   npm run dev
   ```
   Frontend will run on http://localhost:3000

4. Open http://localhost:3000 in your browser

### Manual Setup

#### Backend Setup
```
cd backend
npm install
npm start
```

#### Frontend Setup
```
cd frontend
npm install
npm run dev
```

### PowerShell Issues
If you encounter PowerShell execution policy errors:
1. **Quick Fix:** Right-click `start-manual.cmd` and run as Administrator
2. **Alternative:** Open Command Prompt (`cmd.exe`) and navigate to the project folder, then run `start-manual.cmd`
3. **Full Fix:** Open PowerShell as Administrator and run: `Set-ExecutionPolicy RemoteSigned`

### Troubleshooting
- **Port conflicts:** If ports 3000 or 3001 are busy, change them in `server.js` (backend) or `vite.config.js` (frontend)
- **Dependencies:** Delete `node_modules` folders and re-run installation if you get errors
- **Test servers:** Run `node test-setup.js` to check if both servers are running

### Testing Without AI Model
The app includes placeholder responses with markdown examples. You can test all features before integrating your actual model.

**Test Setup:**
Run `node test-setup.js` to verify both servers are running correctly.

## Integrating Your AI Model

The backend currently has a placeholder function `getModelResponse()` in `server.js`. Replace this with your actual AI model integration:

```javascript
function getModelResponse(input) {
  // Your AI model logic here
  // Return the model's response as a string
  return yourModel.generateResponse(input);
}
```

The model should accept a string input and return a string response. If your model supports markdown, ensure it formats responses accordingly for proper rendering.

## API Endpoints

- `POST /api/chat`: Send a message to the AI model
  - Body: `{ "message": "Your message here" }`
  - Response: `{ "response": "AI response here" }`

- `POST /api/upload`: Upload a file
  - Body: Form data with file
  - Response: `{ "content": "File content as string" }`

## Technologies Used

- **Frontend**: React, Vite, React Markdown, React Syntax Highlighter, Axios, Lucide React
- **Backend**: Node.js, Express, Multer, CORS
- **Styling**: CSS with responsive design

## Browser Support

- Modern browsers with Web Speech API support (Chrome, Edge, Safari)
- File upload works with text-based files (.txt, .md, .js, .py, .html, .css, .json)

## Customization

- Modify the CSS in `frontend/src/index.css` to change the appearance
- Add more file types to the file upload by updating the `accept` attribute in `MessageInput.jsx`
- Extend the API endpoints in `backend/server.js` for additional features