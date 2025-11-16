# Quick Start Guide

Get the AI Prompt Optimizer running in 3 simple steps.

## Prerequisites

You need Node.js installed. Check if you have it:

```bash
node --version
```

If you don't have Node.js, download it from [nodejs.org](https://nodejs.org/)

## Installation (30 seconds)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start the Server

```bash
npm start
```

You should see:
```
AI Prompt Optimizer server running on http://localhost:3000
API endpoint: http://localhost:3000/optimize
```

### Step 3: Open the App

Open `index.html` in your browser:

```bash
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

Or drag `index.html` into your browser.

## Test It Out

Try these examples:

1. Type: **"Write something good"**
2. Click **"Optimize Prompt"**
3. See the magic happen

## What You'll See

**Input:**
```
Write something good
```

**Output:**
```
Write a compelling and engaging piece about an engaging topic 
for a general adult audience interested in engaging narratives

Structure: Use engaging narrative flow, vivid descriptions, 
clear story arc, and emotional resonance...

Length: 800-1500 words with rich detail...

Constraints:
- Maintain consistent tone and narrative voice
- Show, do not just tell
- Include sensory details and vivid imagery
...
```

## More Examples to Try

- "Help me with stuff"
- "Make something cool about AI"
- "Create a thing"
- "Code a function"
- "Explain marketing"
- "Design interface"

## Next Steps

### Use the API Directly

```bash
curl -X POST http://localhost:3000/optimize \
  -H "Content-Type: application/json" \
  -d '{"input": "Write something good"}'
```

### Deploy It

See the full [README.md](README.md) for deployment instructions to:
- GitHub Pages (frontend)
- Render or Vercel (backend)

## Troubleshooting

### Can't install dependencies?

Make sure you have npm installed:
```bash
npm --version
```

### Server won't start?

Port 3000 might be in use. Kill it:
```bash
# macOS/Linux
kill -9 $(lsof -ti:3000)

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Frontend can't connect?

1. Make sure the server is running
2. Check the console for errors
3. Verify `http://localhost:3000/health` responds

## Need Help?

Check the full [README.md](README.md) for detailed documentation.
