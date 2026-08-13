# 🌱 KisanVision AI

### AI-Powered Smart Farming Assistant

KisanVision AI is an AI-powered smart farming platform designed to help farmers monitor crop health, understand farm conditions, get AI-powered agricultural advice, and make better farming decisions through a simple and farmer-friendly interface.

## 🚀 Live Demo

👉 **https://kisanvision-ai.vercel.app/**

## 💻 Source Code

👉 **https://github.com/indarsinghrajawt/kisanvision-ai**

## ✨ Features

### 🌱 Crop AI Scanner
- Upload crop or leaf images
- AI-powered crop health analysis
- Crop condition detection
- AI confidence score
- Crop scan history
- AI verification using Pl@ntNet

### 🤖 AI Advisory
- Understand crop scan results
- AI-generated recommendations
- Recommended next steps
- Crop health guidance
- Save observations to farm history

### 💬 Farmer AI Chat
- AI assistant for farming-related questions
- Ask questions about crops and diseases
- Farming guidance and recommendations
- Supports English and Hindi conversations

### 🌦️ Weather & Irrigation
- Live weather information
- Current temperature
- Humidity
- Rain probability
- Wind speed
- Rainfall information
- Soil moisture monitoring
- Smart irrigation recommendations

### 📋 Farm Records
- AI crop scan history
- Previous crop observations
- Confidence scores
- Automatic record creation
- Centralized farm information

### 🐄 Livestock Management
- Livestock records
- Animal monitoring
- Farm management information

### 🔔 Notifications
- Important farm alerts
- Crop-related notifications
- AI advisory notifications

### 📊 Smart Dashboard
- Crop health overview
- Livestock summary
- Issues detected
- AI advisory summary
- Weather and irrigation overview
- Quick access to important farming tools

---

## 🧠 AI & Technologies

- **Next.js**
- **React**
- **TypeScript**
- **CSS**
- **Groq API**
- **Pl@ntNet API**
- **Weather API**
- **Local Storage**
- **GitHub**
- **Vercel**

---

## 🏗️ Project Structure

```text
KisanVision AI
│
├── app/
│   ├── page.tsx
│   ├── ai-advisory/
│   │   └── page.tsx
│   ├── ai-chat/
│   │   └── page.tsx
│   ├── api/
│   │   ├── analyze/
│   │   │   └── route.ts
│   │   ├── chat/
│   │   │   └── route.ts
│   │   └── weather/
│   │       └── route.ts
│   ├── components/
│   │   └── Sidebar.tsx
│   ├── farm-records/
│   │   └── page.tsx
│   ├── livestock/
│   │   └── page.tsx
│   ├── notifications/
│   │   └── page.tsx
│   ├── scan-crop/
│   │   └── page.tsx
│   ├── weather/
│   │   └── page.tsx
│   ├── globals.css
│   └── layout.tsx
│
├── public/
├── package.json
├── tsconfig.json
└── README.md
How KisanVision AI Works
              👨‍🌾 Farmer
                  │
                  ▼
        ┌───────────────────┐
        │ KisanVision       │
        │ Dashboard         │
        └─────────┬─────────┘
                  │
       ┌──────────┼──────────┐
       ▼          ▼          ▼
   🌱 Crop     💬 AI Chat   🌦️ Weather
   Scanner
       │
       ▼
   🧠 AI Analysis
       │
       ▼
   📊 Crop Health Result
       │
       ▼
   🤖 AI Advisory
       │
       ▼
   💡 Recommended Action
       │
       ▼
   📋 Farm Records
🎯 Problem Statement

Farmers often need to make decisions based on multiple factors such as:

Crop health
Possible crop diseases
Weather conditions
Soil moisture
Irrigation requirements
Previous crop observations
Livestock information

These different sources of information can make farm management difficult.

KisanVision AI brings these capabilities together into one simple smart farming platform.

💡 Our Solution

KisanVision AI provides farmers with a centralized platform where they can:

Scan crop images.
Get AI-powered crop analysis.
Receive actionable recommendations.
Ask farming questions to an AI assistant.
Monitor weather conditions.
Get irrigation guidance.
Maintain farm records.
Monitor livestock.
Receive important notifications.
🌱 Crop Intelligence

The Crop AI Scanner allows farmers to upload an image of a crop or leaf.

Crop Image
     ↓
AI Analysis
     ↓
Detected Condition
     ↓
Confidence Score
     ↓
AI Advisory
     ↓
Recommended Action

The application can also use Pl@ntNet for AI-based plant identification and verification.

🤖 AI Farming Assistant

Farmers can ask questions such as:

Why are my tomato leaves turning yellow?


How often should I irrigate my crop?


What should I check if my crop is not growing properly?


What can cause nutrient deficiency in crops?

The AI assistant provides farming-related guidance based on the farmer's question and available crop information.

🌦️ Smart Weather & Irrigation

KisanVision AI combines weather information with farm conditions to provide irrigation guidance.

The platform displays:

🌡️ Temperature
💧 Humidity
🌧️ Rain probability
💨 Wind speed
🌧️ Rainfall
💦 Soil moisture

This information can help farmers make better irrigation decisions.

📋 Farm Records

Every crop analysis can be recorded in the farm history.

Records can contain:

Crop name
Detected condition
AI confidence
Scan date
Analysis source

This creates a simple digital history of crop observations.

🔐 Security

API keys are stored using environment variables.

Sensitive credentials are not stored in the public GitHub repository.

Example:

PLANTNET_API_KEY=your_plantnet_api_key
GROQ_API_KEY=your_groq_api_key

⚠️ Never upload real API keys to GitHub.

🛠️ Local Installation
1. Clone the repository
git clone https://github.com/indarsinghrajawt/kisanvision-ai.git
2. Open the project
cd kisanvision-ai
3. Install dependencies
npm install
4. Create environment variables

Create a .env.local file in the project root:

PLANTNET_API_KEY=your_plantnet_api_key
GROQ_API_KEY=your_groq_api_key
5. Start the development server
npm run dev
6. Open the application
http://localhost:3000
🧪 Production Build
npm run build

Then:

npm start
☁️ Deployment

KisanVision AI is deployed using Vercel.

Live Application

🚀 https://kisanvision-ai.vercel.app/

Source Code

💻 https://github.com/indarsinghrajawt/kisanvision-ai

🚀 Future Improvements
📱 Dedicated Android application
🎤 Voice-based farmer assistant
🗣️ More Indian regional languages
📡 IoT-based soil sensors
🛰️ Satellite-based crop monitoring
🧠 Advanced crop disease detection models
💰 Crop price and market intelligence
📍 Location-based weather alerts
🌾 Personalized crop recommendations
📈 Farm productivity analytics
🧑‍🌾 Farmer community and expert consultation
📊 Advanced farm analytics dashboard
🎯 Vision

Our vision is to make modern AI-powered farming technology simple, accessible, and useful for farmers.

KisanVision AI aims to bridge the gap between advanced AI technology and practical farming decisions.

🌟 Why KisanVision AI?
Simple Interface
       +
AI Crop Intelligence
       +
AI Farming Assistant
       +
Weather Monitoring
       +
Smart Irrigation
       +
Farm Records
       =
Smart Farming Platform 🌱
👨‍💻 Project

KisanVision AI

An AI-powered smart farming platform focused on crop intelligence, agricultural assistance, weather monitoring, and digital farm management.

⭐ Support

If you find KisanVision AI useful, consider giving the repository a ⭐ on GitHub.

🔗 Links
🚀 Live Demo: https://kisanvision-ai.vercel.app/
💻 GitHub: https://github.com/indarsinghrajawt/kisanvision-ai
🌱 KisanVision AI
Smart Farming. Smarter Decisions.
