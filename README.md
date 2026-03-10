# DesignForge

AI-powered design critique studio built with React, Express, and Groq (Llama 3.3).

Get professional design critiques, generate creative ideas, and challenge yourself with unique briefs.

## Features

- **Design Critique** — Upload designs and get structured feedback with scores on typography, color, layout, hierarchy, and spacing
- **Idea Generator** — Break creative blocks with AI-generated concepts, color palettes, and typography pairings
- **Design Challenges** — Get unique portfolio-worthy briefs at beginner, intermediate, or advanced levels

## Tech Stack

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **AI:** Groq API (Llama 3.3 70B + Llama 4 Scout for vision)
- **Design:** Brutalist/minimalist — Space Grotesk + Space Mono

## Setup

### Prerequisites

- Node.js 18+
- Groq API key ([console.groq.com](https://console.groq.com))

### Install & Run

```bash
# Clone
git clone https://github.com/Peshimam-Ashar-Mohammed/DesignForge.git
cd DesignForge

# Backend
cd server
npm install
cp .env.example .env   # Add your GROQ_API_KEY
node src/index.js

# Frontend (new terminal)
cd client
npm install
npx vite --port 5173
```

Open [http://localhost:5173](http://localhost:5173)

### Environment Variables

Create `server/.env`:

```
PORT=3001
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
GROQ_VISION_MODEL=meta-llama/llama-4-scout-17b-16e-instruct
```

## API Endpoints

| Method | Endpoint        | Body                                             | Description               |
| ------ | --------------- | ------------------------------------------------ | ------------------------- |
| POST   | /api/critique   | multipart/form-data — image, description         | AI critique of a design   |
| POST   | /api/idea       | `{ "topic": "string" }`                          | Generate design ideas     |
| POST   | /api/challenge  | `{ "difficulty": "beginner\|intermediate\|advanced" }` | Generate a design challenge |
| GET    | /api/health     | —                                                | Health check              |

## License

MIT
