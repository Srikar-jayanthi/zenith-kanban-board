# Zenith Kanban Board

An advanced, high-fidelity Drag-and-Drop Kanban Task Management dashboard built with **React**, **Vite**, **Tailwind CSS**, and **@dnd-kit**. Designed with a premium glassmorphic dark theme, it implements robust data persistence and client-side filtering.

## 🚀 Key Features

- **Fluid Drag-and-Drop:** Seamless task movement across columns (`To Do`, `In Progress`, `Done`) powered by `@dnd-kit/core`.
- **Persistent State:** Direct state serialization to browser `localStorage` using a lazy-initialized custom hook `useLocalStorage`.
- **Dynamic Search & Filters:** Case-insensitive search on titles/descriptions and priority filtering, optimized via React's `useMemo` hook to prevent performance bottlenecks.
- **Robust Form Validation:** Lightweight task creation and editing modal managed using `react-hook-form` to optimize component render cycles.
- **Premium Aesthetics:** Sleek, glassmorphic layout, glowing status indicators, custom scrollbars, and calendar alerts for overdue cards.

---

## 🛠️ Architecture & Design Choices

### 1. Component Tree Structure
```
App (State Owner, DndContext)
├── ControlBar (Search, Priority Filters, Create Button)
├── KanbanBoard (Flex Layout Container)
│   ├── Column: To Do (Droppable)
│   │   └── TaskCard (Draggable)
│   ├── Column: In Progress (Droppable)
│   │   └── TaskCard (Draggable)
│   └── Column: Done (Droppable)
│       └── TaskCard (Draggable)
└── TaskForm (Add/Edit Modal, react-hook-form validation)
```

### 2. State Modeling Strategy
The application employs a **Flat Array** for task state. Each task is represented as a flat object containing details and a `status` field (`'todo'`, `'in-progress'`, or `'done'`). 
- *Why?* This eliminates complex nesting, making search operations, multi-stage filtering, and status updates during drops extremely fast.
- Derived state (filtered lists per column) is computed dynamically inside `App.jsx` using `useMemo`.

### 3. Pointer Sensor Activation
To ensure clicking edit/delete buttons inside the draggable task cards doesn't trigger accidental drag events, we configure the `@dnd-kit` `PointerSensor` with an activation constraint of `distance: 8`. A drag event only initiates after the user moves the pointer by at least 8 pixels.

---

## 📂 Project Structure

```
├── src/
│   ├── assets/             # Assets and logos
│   ├── components/
│   │   ├── Column.jsx      # Column container with header count and droppable logic
│   │   ├── ControlBar.jsx  # Search, filter, and task creation trigger bar
│   │   ├── KanbanBoard.jsx # Grid/flex layout wrapper
│   │   ├── TaskCard.jsx    # Draggable card for tasks with editing/deleting triggers
│   │   └── TaskForm.jsx    # Validate, create, and edit tasks modal
│   ├── hooks/
│   │   └── useLocalStorage.js # Custom hook synchronizing state with storage
│   ├── App.jsx             # Main controller and state owner
│   ├── index.css           # Tailwind setup and dark theme presets
│   └── main.jsx            # React root mount script
├── index.html              # HTML shell with Outfit/Inter typography imports
├── tailwind.config.js      # Utility config
└── postcss.config.js       # CSS post-processing config
```

---

## 💻 Getting Started

### Prerequisites
- **Node.js:** v18.0.0 or higher
- **npm:** v9.0.0 or higher

### Installation
Clone the repository and install dependencies:
```bash
npm install
```

### Run Locally (Development Server)
```bash
npm run dev
```

### Production Build
Build and compile assets:
```bash
npm run build
```
Preview the production build:
```bash
npm run preview
```

---

## 🧪 Testing and Test IDs (`data-testid`)

For automated validation, Zenith Kanban exposes the following identifiers:

| Element | Attribute |
| :--- | :--- |
| **To Do Column** | `data-testid="column-todo"` |
| **In Progress Column** | `data-testid="column-in-progress"` |
| **Done Column** | `data-testid="column-done"` |
| **Column Counters** | `data-testid="column-counter-todo"`, `data-testid="column-counter-in-progress"`, `data-testid="column-counter-done"` |
| **Add Task Button** | `data-testid="add-task-button"` |
| **Task Card Container** | `data-testid="task-card-{id}"` |
| **Edit Task Button** | `data-testid="edit-task-button"` |
| **Delete Task Button** | `data-testid="delete-task-button"` |
| **Search Input** | `data-testid="search-input"` |
| **Priority Filter** | `data-testid="priority-filter"` |
| **Task Title Input** | `data-testid="task-title-input"` |
| **Task Description Input** | `data-testid="task-description-input"` |
| **Task Priority Select** | `data-testid="task-priority-select"` |
| **Task Due Date Input** | `data-testid="task-duedate-input"` |
| **Task Submit Button** | `data-testid="task-submit-button"` |
