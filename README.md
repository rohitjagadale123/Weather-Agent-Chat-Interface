# Weather-Agent Chat Interface

A React + TypeScript based chat interface for interacting with a weather agent.  
Supports streaming responses, auto-scrolling, error handling, theme toggle, and keyboard interaction.

## Libraries / Tools Used

- **React** — for building the UI.  
- **TypeScript** — for type safety.  
- **Vite** — dev server / build tool.  
- **Tailwind CSS** — for styling.  
- **React Icons** — for iconography.  
- **@tanstack/react-query** — for managing asynchronous data, mutation state, loading, error.  
- **Axios** (or custom fetch / streaming service) — for HTTP / network requests.  
- **Jest** & **@testing-library/react** / **user-event** etc — for writing unit / integration tests.  
- **ESLint** — for linting / code style. 

Some of the features implemented:

- Chat messages show in a scrollable container. Auto-scrolls to latest message when a new one arrives.  
- Input textarea autofocuses when response completes or error occurs.  
- Clear chat button clears both messages *and* error state.  
- Theme toggle (light / dark mode) using a context.  
- Keyboard handling: `Enter` to send (unless `Shift + Enter` to insert newline).  