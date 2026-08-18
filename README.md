# Travel AI

Travel AI is a lightweight AI-powered travel assistant built with Next.js, React, and TypeScript. Users can enter travel-related prompts, send them to the OpenAI API, and receive AI-generated travel recommendations through a clean, responsive interface.

## Features

- Generate AI-powered travel recommendations
- Submit prompts using the button or the Enter key
- Support for multi-line prompts with Shift + Enter
- View loading and error states
- Save previous prompts and responses locally
- Clear chat history with a single click
- Use suggested prompts for faster interactions
- Responsive design across desktop and mobile devices

## Project Overview

The application was designed as a production-style frontend project with an emphasis on clean architecture, maintainability, and user experience.

Key goals included:

- Building reusable React components
- Creating a responsive and intuitive interface
- Keeping API keys secure through server-side routes
- Maintaining a simple, scalable project structure
- Providing a smooth user experience with loading, validation, and error handling

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- OpenAI API

## Project Structure

```
travel-ai/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ChatHistory.tsx
│   ├── PromptForm.tsx
│   ├── ResponseCard.tsx
│   └── SuggestedPrompts.tsx
├── lib/
│   └── storage.ts
├── types/
│   └── chat.ts
├── .env.local
└── README.md
```

## Getting Started

### Clone the repository

```bash
git clone https://github.com/jcab118/travel-ai.git
cd travel-ai
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env.local` file in the project root.

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Run the application

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

## Key Functionality

- AI-generated travel recommendations
- Secure server-side API communication
- Local chat history persistence using localStorage
- Suggested travel prompts
- Responsive user interface
- Graceful loading and error handling
- Clean, reusable component architecture

## Design Decisions

- Built with the Next.js App Router
- Protected the OpenAI API key using a server-side API route
- Organized the UI into reusable components
- Used React Hooks for lightweight state management
- Used localStorage instead of a database for simplicity
- Focused on performance, readability, and maintainability

## Future Enhancements

- User authentication
- Saved itineraries
- Destination images
- Flight and hotel integrations
- Streaming AI responses
- Conversation history synced to a database

## Notes

- The OpenAI API key is intentionally excluded from the repository.
- Chat history is stored locally in the browser.
- This project demonstrates modern React, Next.js, TypeScript, and API integration best practices.