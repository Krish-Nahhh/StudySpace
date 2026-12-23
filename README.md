# StudySpace

StudySpace is a shared study room for classmates. Create a session for your next exam, keep the discussion and study materials easy to find, and use a focus timer to structure your work.

**[Open StudySpace](https://study-space-two.vercel.app/)**

## What you can do

### Organize a study session

Give your session a title, describe what you plan to cover, and add a meeting link if you're studying over a call. Classmates can browse sessions, check the details, and join from the session card.

### Chat with classmates

Use the session chat to work through a question together, or send a direct message to a classmate. Both chats support emoji messages, typing indicators, and editing your own messages. In session chats, you can also react to a message without interrupting the discussion.

### Share study materials

Add links to lecture notes, practice papers, videos, and other materials in the Resource Hub. Give each link a title, description, and subject so classmates can filter the collection and find what they need.

### Plan a focus block

Use the Pomodoro timer to alternate between study time and breaks. Choose how long each block lasts, make a task list, jot down notes, and track completed sessions and total study time.

> Timer settings, progress, tasks, and notes are currently shared across accounts. Keep personal information out of the timer's notes and task list.

## Tech stack

| Area | Technologies | How StudySpace uses them |
| --- | --- | --- |
| Frontend | React, React Router, CSS | Build the interface, navigate between pages, and adapt layouts to different screen sizes. |
| Backend | Node.js, Express | Handle requests for accounts, study sessions, messages, resources, and timer progress. |
| Real-time chat | Socket.IO | Deliver new messages, edits, reactions, and typing indicators to connected classmates. |
| Database | PostgreSQL on Neon | Store accounts, chat history, session details, shared links, and Pomodoro data. |
| Authentication | bcryptjs, JSON Web Tokens (JWT) | Hash passwords and verify signed-in users for protected requests and chat connections. |
| Hosting | Vercel | Serve the React app and backend API from the same domain. |
