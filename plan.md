# SkillFinder – Skill Development Chatbot

## 1. Project Overview

SkillFinder is a React-based Skill Development Chatbot designed to help users explore different skills, identify learning interests, and receive beginner-friendly guidance.

The application provides a simple chatting interface where users can ask questions about programming, technical skills, communication skills, career development, and learning roadmaps.

The chatbot uses predefined responses and keyword matching to simulate conversations.

## 2. Project Objectives

- Help users explore different skills.
- Provide basic skill development guidance.
- Suggest beginner-friendly learning roadmaps.
- Create an interactive chatbot experience.
- Maintain previous chat conversations.
- Provide a simple and responsive user interface.

## 3. Project Pages

### Page 1: Login Page

Features:
- Email input field.
- Password input field.
- Form validation.
- Fixed demo login credentials.
- Error message for incorrect credentials.
- Navigation to Chat List after successful login.

Demo credentials:
- Email: skillfinder@gmail.com
- Password: 123456

### Page 2: Chat List Page

Features:
- Display previous conversations.
- Start a new conversation.
- Select an existing conversation.
- Switch between conversations.
- Delete conversations.
- Display an empty state when no chats exist.
- Navigation to Profile and Settings.

### Page 3: Chat Window Page

Features:
- Display user messages.
- Display chatbot responses.
- Message input field.
- Send message button.
- Simulated chatbot replies.
- Typing indicator.
- Message timestamps.
- Previous conversation loading.
- Fallback responses for unknown questions.

Chatbot categories:

1. Programming Skills
2. Technical Skills
3. Communication Skills
4. Career Development
5. Learning Roadmaps

Example:

User: I want to learn Python.

SkillFinder: Provides a beginner-friendly Python learning roadmap.

### Page 4: Profile and Settings Page

Features:
- Display user profile.
- Edit basic profile information.
- Save profile changes.
- Application settings.
- Logout functionality.

## 4. Technology Stack

- React
- Vite
- JavaScript
- CSS
- React Router
- React Context API
- LocalStorage
- Lucide React
- shadcn/ui (as required by the assignment)

No backend or external AI API will be used.

## 5. Design Requirements

Theme:
- Purple
- White
- Light Lavender

Design style:
- Modern and minimal interface.
- Clean typography.
- Rounded cards and buttons.
- Consistent spacing.
- Reusable UI components.
- Responsive navigation.

The application must support:
- Desktop
- Laptop
- Tablet
- Mobile

## 6. Folder Structure

src/
│
├── components/
│   ├── Navbar
│   ├── Sidebar
│   ├── ChatCard
│   ├── ChatMessage
│   └── ChatInput
│
├── pages/
│   ├── Login
│   ├── ChatList
│   ├── ChatWindow
│   └── ProfileSettings
│
├── context/
│   ├── AuthContext
│   └── ChatContext
│
├── data/
│   └── chatbotResponses
│
├── lib/
│   └── storage
│
├── App.jsx
├── App.css
└── main.jsx

## 7. State Management

### React Context API

AuthContext:
- Manage login status.
- Manage user profile.
- Handle login and logout.

ChatContext:
- Manage chat history.
- Manage messages.
- Manage active conversation.
- Handle new and deleted conversations.

### LocalStorage

Store:
- Login session status.
- User profile information.
- Previous conversations.
- Chat messages.

Do not store passwords in LocalStorage.

Context will manage active application state, while LocalStorage will preserve required data after browser refresh.

## 8. Chatbot Functionality

The chatbot will use predefined responses and simple keyword/category matching.

It will provide guidance related to the five predefined skill categories.

A fallback response will be displayed when the chatbot cannot identify a suitable category.

A simulated typing indicator may be used before displaying chatbot responses.

No real AI model or backend connection is required.

## 9. Navigation and Application Flow

Login Page
→ Chat List Page
→ Chat Window Page
→ Profile and Settings Page

Users can return to the Chat List from the Chat Window.

Users can switch between previous conversations.

Logout will end the simulated session and return the user to the Login Page without deleting saved conversations.

## 10. Responsive Design

The application must work across desktop, laptop, tablet, and mobile devices.

Requirements:
- No horizontal scrolling.
- No overlapping elements.
- Proper mobile navigation.
- Readable text.
- Responsive chat layout.
- Consistent spacing and alignment.

## 11. Data Handling and Validation

- Validate login inputs.
- Display appropriate error messages.
- Use unique IDs for conversations and messages.
- Preserve previous conversations.
- Restore saved data after browser refresh.
- Handle empty chat lists.
- Prevent empty messages from being sent.

## 12. Accessibility and Usability

- Use semantic HTML.
- Provide accessible button labels.
- Support keyboard navigation.
- Maintain readable color contrast.
- Display visible focus states.
- Provide clear error messages.

## 13. GitHub Requirements

- Maintain the project in GitHub.
- Push progress every week.
- Use meaningful commit messages.
- Maintain project documentation.
- Update README.md with project information.
- Keep the repository organized.

## 14. Fifteen-Week Development Plan

The project will follow the faculty's official 15-week React assignment guide.

- Week 1: Project setup and initialization.
- Week 2: Project planning, documentation and wireframes.
- Week 3: Component development.
- Week 4: Responsive design.
- Week 5: shadcn and MCP integration as required.
- Week 6: Follow the assigned weekly development task.
- Week 7: Follow the assigned weekly development task.
- Week 8: Follow the assigned weekly development task.
- Week 9: Follow the assigned weekly development task.
- Week 10: Follow the assigned weekly development task.
- Week 11: Follow the assigned weekly development task.
- Week 12: Follow the assigned weekly development task.
- Week 13: Follow the assigned weekly development task.
- Week 14: Testing and documentation.
- Week 15: Final demonstration and viva.

Each weekly task will be implemented according to the faculty's instructions and the SkillFinder project requirements.

## 15. Testing Requirements

Test the following:

- Login with correct credentials.
- Login with incorrect credentials.
- Logout functionality.
- Page navigation.
- Creating new conversations.
- Switching between conversations.
- Sending messages.
- Simulated chatbot responses.
- Deleting conversations.
- Profile editing.
- LocalStorage persistence.
- Browser refresh behavior.
- Desktop and mobile responsiveness.

Fix errors before final submission.

## 16. Project Limitations

- No backend.
- No database.
- No real user authentication.
- No external AI API.
- No real-time multi-user communication.
- Chatbot responses are predefined and simulated.

## 17. Final Expected Outcome

The final SkillFinder application should provide:

- Four functional pages.
- Working frontend navigation.
- Fixed demo login.
- Interactive simulated chatbot.
- Skill development guidance.
- Conversation history.
- Profile and settings management.
- React Context state management.
- LocalStorage persistence.
- Responsive design.
- Organized React components.
- GitHub documentation.

**Project Goal:**

To develop a simple, responsive and interactive Skill Development Chatbot using React frontend technologies.