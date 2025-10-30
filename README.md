# EduSmart

**EduSmart** is a comprehensive, AI-powered educational platform designed to provide students with a personalized and engaging learning experience. It combines a suite of intelligent tools with a modern, user-friendly interface to support learners across various subjects and professional aspirations.

### Core Features:

1.  **Personalized Dashboard:** Upon logging in, users are greeted with a dynamic dashboard that features a unique motivational quote, a summary of their progress, and quick access to all the platform's tools.

2.  **AI Tutor:** Students can enter any topic, and the AI Tutor generates a complete lesson plan, including:
    *   A detailed introduction to the subject.
    *   A breakdown of key concepts.
    *   A step-by-step example problem.
    *   Practice problems with answers.
    *   A curated list of relevant YouTube video tutorials to supplement learning.

3.  **Problem Solver:** This powerful tool helps students overcome challenging problems by providing step-by-step solutions. Users can either type out their problem or simply upload a photo of it.

4.  **Adaptive Practice Sessions:** Users can start a practice quiz on any subject. The AI dynamically adjusts the difficulty of the questions based on the student's performance, ensuring an optimal learning curve.

5.  **AI-Powered Career Roadmap:** For students planning their future, this feature generates a detailed career roadmap. By entering a desired job role (e.g., "Data Scientist"), users receive a list of essential skills to learn and a curated list of real online courses to help them get started.

6.  **Essay Grader:** Improve writing skills with instant feedback. Students can paste their essays to receive an overall score, a summary of strengths and weaknesses, and a completely rewritten, enhanced version of their work.

7.  **Language Tutor:** A versatile tool for language learners that can translate text between multiple languages (including English, Marathi, and Hindi) and correct grammatical errors in a piece of text, providing explanations for the corrections.

8.  **Virtual Classroom:** This feature simulates a classroom environment, complete with a video feed and chat functionality. It also includes an AI tool to convert pasted lecture notes into a downloadable audio file, perfect for on-the-go review.

9.  **Study Goals Manager:** A built-in task manager that allows students to create and track their study goals, set deadlines, and mark tasks as complete, helping them stay organized and motivated.

---

## Project Structure and File Explanations

The project is a modern web application built with Next.js and TypeScript. It uses Tailwind CSS and ShadCN for styling, and Google's Genkit for its AI features.

### Core Configuration Files

*   **`.env`**: This file stores secret keys and environment-specific variables. It holds the `GEMINI_API_KEY` and `YOUTUBE_API_KEY`, keeping them secure and out of the main codebase.
*   **`package.json`**: This is the heart of the Node.js project. It lists all the project's dependencies (like React, Next.js, Genkit, and ShadCN components) and defines scripts for running, building, and developing the application (e.g., `npm run dev`).
*   **`next.config.ts`**: The main configuration file for the Next.js framework. It's used to customize Next.js's behavior, such as setting up image domains, managing server action timeouts for long-running AI tasks, and ignoring certain build errors.
*   **`tailwind.config.ts`**: This file configures Tailwind CSS. It's where the custom font families (`Inter`, `Space Grotesk`) and the application's color palette are defined.
*   **`apphosting.yaml`**: This file configures the Firebase App Hosting environment, such as setting the maximum number of server instances.
*   **`components.json`**: This is a configuration file for ShadCN UI, defining where to find components, styles, and utility functions.
*   **`tsconfig.json`**: The TypeScript configuration file. It tells the TypeScript compiler how to handle the project's files, defining path aliases (like `@/*`) and compiler rules.

### AI Engine (`src/ai/`)

This directory contains all the logic for the application's AI features, powered by Genkit.

*   **`src/ai/genkit.ts`**: The central file for Genkit setup. It initializes Genkit and configures it to use the Google AI plugin with the Gemini model, making the `ai` object available to all other flows.
*   **`src/ai/dev.ts`**: A development utility file used to start the Genkit development server, which allows for testing and debugging the AI flows locally.
*   **`src/ai/flows/`**: This directory holds the individual AI "flows" for each specific feature. Each flow defines the input, output, and the prompt sent to the Gemini model.
    *   **`generate-lesson-plan.ts`**: Powers the **AI Tutor**. It takes a topic and generates a structured lesson plan.
    *   **`solve-problem.ts`**: Powers the **Problem Solver**. It accepts either text or an image of a problem and returns a step-by-step solution.
    *   **`generate-practice-question.ts` & `dynamically-adjust-difficulty.ts`**: Work together for the **Practice Session**. They generate questions and then adjust the difficulty based on the user's performance.
    *   **`generate-career-roadmap.ts`**: Powers the **Career Roadmap** feature. It takes a job title and generates a list of skills and recommended online courses.
    *   **`grade-essay.ts`**: Powers the **Essay Grader**. It analyzes an essay to provide a score, feedback, and an enhanced version.
    *   **`language-tutor.ts`**: Powers the **Language Tutor**. It can either translate text between languages or correct grammatical errors.
    *   **`generate-lecture-audio.ts`**: Powers the audio generation feature in the **Virtual Classroom**. It converts text notes into a downloadable audio file (Text-to-Speech).

### Application Frontend (`src/app/`)

This is where all the user-facing pages and components of the Next.js application live, following the App Router paradigm.

*   **`src/app/layout.tsx`**: The root layout for the entire application. It defines the main `<html>` and `<body>` structure, includes the global stylesheet (`globals.css`), and sets up the Toaster for notifications.
*   **`src/app/globals.css`**: The global stylesheet. This is where the custom color scheme is defined using CSS variables, which are then used by Tailwind CSS throughout the app.
*   **`src/app/page.tsx` & `src/app/signup/page.tsx`**: These are the public-facing login and signup pages that new or logged-out users see.
*   **`src/app/(app)/`**: This is a Next.js "route group" that contains all the pages a user sees *after* logging in.
    *   **`layout.tsx`**: The layout specific to the authenticated part of the app. It renders the main sidebar navigation and the top header bar that are common to all pages within this group.
    *   **`dashboard/page.tsx`**: The user's main dashboard, displaying the motivational quote, quick links to features, and progress charts.
    *   **`<feature>/page.tsx`**: Each feature has its own page file (e.g., `tutor/page.tsx`, `solver/page.tsx`). These files are simple and primarily render the main component for that feature.

### UI Components (`src/components/`)

This directory contains all the reusable React components that make up the user interface.

*   **`src/components/logo.tsx`**: A simple component that renders the application's "EduSmart" logo.
*   **`AITutor.tsx`, `Solver.tsx`, `PracticeSession.tsx`, etc.**: These are the main "feature components". Each one contains the complete UI and client-side logic for a specific feature, including form handling, state management, and calling the server actions to trigger the AI flows.
*   **`src/components/ui/`**: This directory contains all the general-purpose UI components provided by ShadCN, such as `Button.tsx`, `Card.tsx`, `Input.tsx`, and `Sidebar.tsx`. These are the building blocks of the application's interface.

### Server & Client Logic

*   **`src/app/actions.ts`**: This crucial file acts as the bridge between the frontend components and the backend AI flows. It defines "Server Actions"—secure functions that run on the server. When a user clicks a button (e.g., "Generate Lesson"), a function in a component calls one of these server actions, which in turn executes the corresponding Genkit AI flow and returns the result.
*   **`src/app/api/youtube/search/route.ts`**: This is a dedicated API route for searching YouTube. It securely uses the `YOUTUBE_API_KEY` on the server to fetch video data without exposing the key to the client.
*   **`src/hooks/`**: This directory contains custom React Hooks for reusable client-side logic.
    *   **`use-speech-recognition.ts`**: Encapsulates the browser's speech recognition API to provide a simple way to handle voice input in multiple components.
    *   **`use-performance.tsx`**: Manages storing and retrieving user performance data from the browser's `localStorage`.
    *   **`use-toast.ts`**: Provides a system for showing toast notifications.
    *   **`use-mobile.tsx`**: A utility hook to detect if the user is on a mobile device.

### Tech Stack:

*   **Frontend:** Next.js, React, TypeScript
*   **Styling:** Tailwind CSS, ShadCN UI Components
*   **Generative AI:** Google's Gemini models via Genkit
*   **APIs:** YouTube Data API for video search
