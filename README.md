🚀 NovaXFlow – AI Personal Assistant
Amazon Nova AI Hackathon Project
<p align="center"> <img src="https://img.shields.io/badge/AWS-Amazon%20Nova-orange?style=for-the-badge&logo=amazonaws"/> <img src="https://img.shields.io/badge/AI-Assistant-blue?style=for-the-badge"/> <img src="https://img.shields.io/badge/Hackathon-Amazon%20Nova-purple?style=for-the-badge"/> <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge"/> </p> <p align="center"> <img src="https://readme-typing-svg.herokuapp.com?font=Orbitron&size=28&duration=3000&color=00F7FF&center=true&vCenter=true&width=900&lines=NovaXFlow+AI+Assistant;Powered+by+Amazon+Nova;AI+for+Productivity+and+Life+Management;Built+for+Amazon+Nova+Hackathon" /> </p>
🧠 About NovaXFlow

NovaXFlow is an intelligent AI personal assistant powered by Amazon Nova that helps users manage daily tasks such as scheduling appointments, setting reminders, and organizing documents through natural conversation.

The assistant uses advanced reasoning models from Amazon Bedrock to understand user requests and respond intelligently. Users can interact with NovaXFlow through text, voice, documents, or images.

NovaXFlow demonstrates Generative AI, Agent-based architecture, and Multimodal understanding in a real-world productivity application.

👨‍💻 Team
🧑‍🚀 Team Leader

Rashmi Ranjan Behera

👩‍💻 Team Members

Laxmikanta Naik

Pratistha Behera

Kiran Bisoyi

🎥 Project Animation Preview
<p align="center"> <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdG5ycWZ4d2Y5a3p6M3ZqY3dqOHdyaWJzNGhya2Q2Y3M0eGxpcnQ3MCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/26tn33aiTi1jkl6H6/giphy.gif" width="600"/> </p>
🌍 Who It Helps

NovaXFlow provides meaningful impact for:

👨‍👩‍👧 Busy Families

Coordinate family schedules and never miss appointments.

🧠 Neurodivergent Users

Reduce life-admin stress using a natural conversation interface.

👨‍💼 Freelancers & Small Teams

Manage work and personal schedules together.

⏰ Forgetful Users

Receive reminders and notifications so nothing slips through.

⚡ Core Features
🤖 Multi-Agent Architecture

NovaXFlow coordinates multiple AI agents:

Scheduler Agent → manages calendar & reminders

Organizer Agent → manages documents & planning

📅 Smart Scheduling

Ask things like:

What do I have today?
Schedule meeting tomorrow
Remind me at 9:30

NovaXFlow automatically fetches and organizes your schedule.

🔔 Reminder System

Create reminders that sync directly to:

Apple Calendar

iPhone notifications

Personal / Work / Family calendars

💬 Natural Conversation

Chat with NovaXFlow using simple language.

Example:

What's my schedule tomorrow?
Add meeting at 3pm
Summarize this document
🛠 Tech Stack
Component	Technology
Runtime	Node.js 20+
Language	TypeScript
AI Model	Amazon Nova 2 Lite
AI Platform	Amazon Bedrock
SDK	AWS Bedrock Runtime SDK
Frontend	Next.js 14
Calendar	iCloud CalDAV
API	Bedrock Converse API
🤖 Amazon Nova Integration

NovaXFlow integrates Amazon Nova models via AWS Bedrock.

🔹 Nova 2 Lite

Primary reasoning model for AI responses and scheduling.

🔹 Nova 2 Multimodal Embeddings

Helps understand documents and images.

🔹 Nova 2 Sonic

Future support for voice-based AI interaction.

📂 Project Structure
navi/
│
├── app/
│   ├── api/chat/
│   │   └── route.ts
│   ├── layout.tsx
│   └── page.tsx
│
├── lib/
│   ├── bedrock.ts
│   └── appleCalendar.ts
│
├── package.json
├── tsconfig.json
└── README.md
⚙️ Prerequisites

You need the following:

Node.js 18+ (20 recommended)

AWS account with Bedrock access

Amazon Nova model access

AWS credentials

🚀 Getting Started
Install dependencies
npm install
Create environment file
cp .env.example .env
Run development server
npm run dev

Open:

http://localhost:3000

Start chatting with NovaXFlow AI.

🔐 AWS Configuration

Add the following in .env

AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=us.amazon.nova-2-lite-v1:0

Required IAM permission:

bedrock:InvokeModel
📱 Apple Calendar Integration

NovaXFlow can sync reminders to iCloud Calendar.

Add to .env
APPLE_ID=your_icloud_email
APPLE_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx

Events will automatically appear on your iPhone calendar.

🧠 Hackathon Category
Agentic AI

NovaXFlow demonstrates AI agents using Amazon Nova reasoning to manage real-world productivity tasks.

📜 License

MIT License

<p align="center">
⭐ If you like this project, give it a star!
</p>

If you want, I can also make an 🔥 ultra-professional animated GitHub README (like top AI projects) with:

contributor avatars

animated architecture diagram

NovaXFlow logo

live demo section

GitHub stats animation

Devpost submission layout
