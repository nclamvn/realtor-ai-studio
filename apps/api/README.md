# RealEstate API

Backend API for RealEstate Auto-Profile Studio.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=sk-your-actual-key-here
```

## Development

```bash
npm run dev
```

Server will run on: http://localhost:4000

## Endpoints

### Health Check
```
GET /health
```

### Generate Property Profile
```
POST /api/generate-profile
```

Request body:
```json
{
  "address": "string",
  "area": "string",
  "price": "string",
  "bedrooms": "string",
  "bathrooms": "string",
  "condition": "string",
  "legal": "string",
  "amenities": "string",
  "pros": "string",
  "cons": "string",
  "context": "string",
  "sellerGoal": "string"
}
```

Response:
```json
{
  "shortDescription": "string",
  "longDescription": "string",
  "usp": ["string"],
  "buyerPersona": "string",
  "locationAnalysis": {
    "strengths": "string",
    "weaknesses": "string",
    "suitableFor": "string",
    "transportation": "string"
  },
  "priceStrategy": {
    "assessment": "string",
    "recommendation": "string",
    "negotiationTips": "string"
  }
}
```

## Build

```bash
npm run build
```

## Production

```bash
npm start
```
