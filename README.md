Invoice Management App

A responsive invoice management application built with React (TypeScript) and Redux Toolkit. It supports full CRUD operations, invoice status management, filtering, and theme switching.

Live Demo

https://invoice-app-one-lemon.vercel.app/

Repository

https://github.com/DanielUtodio/invoice-app

Features
Create, read, update, and delete invoices
Save invoices as draft
Mark invoices as paid
Filter invoices by status (All, Draft, Pending, Paid)
Responsive layout across mobile, tablet, and desktop
Light and dark theme support using Redux + persistence
Modal-based invoice creation and editing
Delete confirmation modal
Tech Stack
React + TypeScript (TSX)
Redux Toolkit
Redux Persist
React Router (v6.4+)
Tailwind CSS
Vite
Setup Instructions

Clone the repository and install dependencies:

git clone https://github.com/DanielUtodio/invoice-app.git
cd invoice-app
npm install
npm run dev

To build for production:

npm run build
Architecture

The application follows a feature-based structure for scalability and clarity:

features/ contains Redux slices grouped by domain (invoices, filter, theme)
components/ contains reusable UI elements (cards, modals, layout, sidebar)
pages/ represents route-level views
app/store.ts handles Redux store configuration and persistence

Global state is managed with Redux Toolkit, while UI-specific state (such as modal visibility) is handled locally using React state.

State Management

Global state includes:

Invoices (CRUD operations and status updates)
Filter (status-based filtering)
Theme (light/dark mode)

Redux Persist is used to retain state across page reloads.

Local state is used for:

Modal visibility (create/edit/delete flows)
Trade-offs
Redux Toolkit was chosen over React Context for better scalability and separation of concerns.
Data is stored locally using Redux Persist instead of a backend to simplify deployment within the project scope.
A single reusable modal handles both create and edit operations to reduce duplication.
Accessibility
Semantic HTML elements are used where applicable
Interactive elements use proper <button> elements
Form inputs are associated with labels
Color contrast is considered for both light and dark themes

Planned improvements:

Focus trapping within modals
ESC key support for closing modals
Enhanced keyboard navigation
Known Limitations
No backend integration (data stored locally)
Form validation can be extended further
Accessibility features can be improved (focus management, ARIA roles)
Future Improvements
Backend integration (Node/Express or Next.js API)
Stronger form validation and error handling
Improved accessibility compliance
Better mobile responsiveness and layout refinements
UI polish and animations