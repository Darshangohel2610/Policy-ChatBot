# Simple Peach Chatbot UI — Build Guide (React + TypeScript + MUI)

A clean, modern, **peach-themed** responsive chatbot UI built with React + TypeScript and Material UI. Messages appear in the center, and an input bar with a send button sits fixed at the bottom.

This guide is intentionally simple: just connect to your **FastAPI backend endpoint** and display messages.

---

## Project Setup

* Initialize a new React + TypeScript project using Vite.
* Install Material UI and Axios for styling and API calls.
* Ensure the app runs locally with `npm run dev`.

---

## Project Structure

Keep the project minimal:

```
src/
  api/
  components/
  App.tsx
  main.tsx
  theme.ts
  types.ts
```

---

## Theme — Peach Style

* Use a soft peach color (`#FF8A7A`) as the **primary** color.
* Background should be light peach/white.
* Text should use a dark gray (`#3D3A3A`).
* Rounded corners for inputs, buttons, and message bubbles.

---

## Types

* Define a `ChatMessage` type with fields: `id`, `role` (`user` | `bot`), and `content`.

---

## API Client

* Create a small API client that:

  * Sends the user message to your FastAPI endpoint.
  * Receives the bot reply and returns it.

---

## Components

1. **MessageBubble**

   * Displays a single chat message.
   * User messages are right-aligned with peach background.
   * Bot messages are left-aligned with gray background.

2. **Composer**

   * Input field at the bottom.
   * Send button with an icon.
   * Supports Enter key to send.

3. **ChatWindow**

   * Central container with:

     * Scrollable message list.
     * Composer fixed at the bottom.
   * Handles sending user messages and appending bot replies.

---

## App Root

* Wrap everything with MUI ThemeProvider using the peach theme.
* Render the `ChatWindow`.

---

## Definition of Done ✅

* Responsive layout: chat messages center, composer fixed at bottom.
* Peach theme applied (primary color, background).
* Messages appear correctly (user right-aligned, bot left-aligned).
* Input supports Enter key and send button.
* Connects to FastAPI endpoint for replies.

---

That’s it — a clean, simple, responsive chatbot UI with peach styling.
