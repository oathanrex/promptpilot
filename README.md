# AI Prompt Optimizer

A production-ready tool that transforms vague, unclear user inputs into fully optimized, high-quality 10/10 prompts.

## Overview

This tool takes any vague or low-context user input (like "Write something good", "Help me", "Make something cool about stuff") and converts it into a fully detailed, structured, specific, clarity-optimized prompt that can be used directly by any AI model.

## Features

- **Intelligent Analysis**: Detects domain, intent, and missing elements
- **Domain-Specific Optimization**: Tailored improvements for Technical, Creative, Business, Educational, Analytical, and Design domains
- **5W1H Framework**: Ensures completeness (What, Who, How, Scope, Constraints)
- **Quality Scoring**: Provides clarity, specificity, and structure scores (0-10)
- **Real-time Processing**: Instant optimization through REST API
- **Clean UI**: Modern, responsive web interface

## Project Structure

```
ai-prompt-optimizer/
├── index.html          # Frontend web interface
├── server.js           # Backend API server with optimization logic
├── package.json        # Node.js dependencies
└── README.md          # This file
```

## Installation & Setup

### Prerequisites

- Node.js 14.0.0 or higher
- npm (comes with Node.js)

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web server framework
- `cors` - Cross-origin resource sharing
- `nodemon` - Auto-restart during development (optional)

### Step 2: Start the Backend Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

The server will start on `http://localhost:3000`

You should see:
```
AI Prompt Optimizer server running on http://localhost:3000
API endpoint: http://localhost:3000/optimize
```

### Step 3: Open the Frontend

Open `index.html` in your web browser:

```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

Or simply drag `index.html` into your browser.

## Usage

### Web Interface

1. Enter any vague prompt in the input box
2. Click "Optimize Prompt"
3. View the optimized prompt and quality scores
4. Click "Copy" to copy the result

### Example Transformations

**Input:** "Write something good"

**Output:**
```
Write a compelling and engaging piece about an engaging topic for a general adult 
audience interested in engaging narratives

Structure: Use engaging narrative flow, vivid descriptions, clear story arc, and 
emotional resonance. Include a compelling introduction, developed middle, and 
satisfying conclusion.

Length: 800-1500 words with rich detail and character development.

Constraints:
- Maintain consistent tone and narrative voice
- Show, do not just tell
- Include sensory details and vivid imagery
- Ensure originality and avoid cliches

Expected Output: Polished, publication-ready content with strong narrative elements 
and emotional impact.
```

**Input:** "Help me with stuff"

**Output:**
```
Develop helpful content for the specified topic for a general professional audience

Structure: Organize with clear sections, logical flow, supporting examples, and 
actionable takeaways.

Length: 600-1000 words with comprehensive coverage.

Constraints:
- Be specific and concrete
- Maintain clarity and coherence
- Support claims with examples or evidence
- Ensure logical flow and organization

Expected Output: Well-organized, comprehensive content that fully addresses the 
topic with clarity and depth.
```

**Input:** "Make something cool about AI"

**Output:**
```
Create comprehensive content on AI for a general professional audience

Structure: Organize with clear sections, logical flow, supporting examples, and 
actionable takeaways.

Length: 600-1000 words with comprehensive coverage.

Constraints:
- Be specific and concrete
- Maintain clarity and coherence
- Support claims with examples or evidence
- Ensure logical flow and organization

Expected Output: Well-organized, comprehensive content that fully addresses the 
topic with clarity and depth.
```

**Input:** "Code a function"

**Output:**
```
Create a production-ready implementation of a software solution for software 
developers with intermediate to advanced technical knowledge

Structure: Include clear code examples, inline comments, step-by-step explanations, 
and best practices. Use proper syntax highlighting and error handling.

Length: 100-200 lines of code with comprehensive documentation, or 800-1200 words 
if explanatory.

Constraints:
- Follow industry best practices and coding standards
- Include proper error handling and edge cases
- Add comprehensive inline documentation
- Ensure code is production-ready and maintainable

Expected Output: Fully functional, tested code with documentation, usage examples, 
and deployment notes.
```

### API Usage

#### Endpoint: POST /optimize

**Request:**
```bash
curl -X POST http://localhost:3000/optimize \
  -H "Content-Type: application/json" \
  -d '{"input": "Write something good"}'
```

**Response:**
```json
{
  "optimized": "Write a compelling and engaging piece about...",
  "score": 9,
  "details": {
    "clarity": 10,
    "specificity": 8,
    "structure": 10
  }
}
```

#### Endpoint: GET /health

**Request:**
```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Prompt Optimizer is running"
}
```

## How It Works

### 1. Input Analysis

The optimizer analyzes the input for:
- **Vague terms**: something, stuff, thing, good, nice, cool
- **Domain**: technical, creative, business, educational, analytical, design
- **Action/Intent**: write, create, explain, analyze, help
- **Topic extraction**: Identifies specific topics mentioned
- **Missing elements**: What's missing from 5W1H framework

### 2. Optimization Logic

Based on the analysis, the optimizer:
- Replaces vague terms with specific language
- Adds missing audience specification
- Includes format and structure guidelines
- Specifies scope and length requirements
- Adds domain-appropriate constraints
- Defines clear output expectations

### 3. Quality Scoring

The system calculates three scores:

- **Clarity (0-10)**: Absence of vague terms and ambiguity
- **Specificity (0-10)**: Ratio of specific terms to total words
- **Structure (0-10)**: Organization, sections, and formatting
- **Overall Score**: Average of the three metrics

## Deployment

### Deploy Frontend (GitHub Pages)

1. Create a GitHub repository
2. Push `index.html` to the repository
3. Go to Settings → Pages
4. Select branch and root folder
5. Save and get your URL

### Deploy Backend (Render)

1. Create account on [Render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node
5. Deploy

### Deploy Backend (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Follow prompts
4. Get deployment URL

**Important**: Update `API_ENDPOINT` in `index.html` to your deployed backend URL.

```javascript
// In index.html, change this line:
const API_ENDPOINT = 'https://your-backend-url.com/optimize';
```

## Configuration

### Change Port

Edit `server.js`:
```javascript
const PORT = 3000; // Change to your preferred port
```

### Add New Domain

Edit the `detectDomain` method in `server.js`:
```javascript
detectDomain(input) {
    const domains = {
        'your-domain': ['keyword1', 'keyword2', 'keyword3'],
        // ... existing domains
    };
    // ...
}
```

Then add corresponding optimization logic in:
- `getActionPhrase()`
- `getDefaultTopic()`
- `getAudienceForDomain()`
- `getFormatForDomain()`
- `getScopeForDomain()`
- `getConstraintsForDomain()`
- `getOutputExpectations()`

## Testing

### Test the API directly

```bash
# Test optimization
curl -X POST http://localhost:3000/optimize \
  -H "Content-Type: application/json" \
  -d '{"input": "Create a thing"}'

# Test health check
curl http://localhost:3000/health

# Test root endpoint
curl http://localhost:3000
```

### Test cases to try

- "Write something good"
- "Help me with stuff"
- "Make something cool about AI"
- "Create a thing"
- "Code a function"
- "Explain marketing"
- "Design interface"

## Troubleshooting

### Backend won't start

**Error**: `Error: Cannot find module 'express'`

**Solution**: Run `npm install`

### Frontend can't connect to backend

**Error**: "Connection Error - Make sure the backend server is running"

**Solution**: 
1. Verify backend is running: `curl http://localhost:3000/health`
2. Check CORS is enabled in `server.js`
3. Verify port 3000 is not in use: `lsof -i :3000`

### Port already in use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
1. Kill process using port: `kill -9 $(lsof -ti:3000)`
2. Or change port in `server.js` and `index.html`

## License

MIT

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## Support

For issues, questions, or contributions, please open an issue on GitHub.
