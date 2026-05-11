# Interview Task Management App

This is a minimal React task management system built for interview-style coding.
It uses reusable components, a simple data model, and drag-and-drop between `Todo`, `Progress`, and `Done`.
The implementation keeps the code easy to explain and avoids extra React complexity.

## What to build first

1. Define the task model:
   - `id`: unique string
   - `title`: task name
   - `status`: one of `todo`, `progress`, `done`
2. Build a simple board layout:
   - `Column` renders a lane and handles drop events
   - each task becomes a draggable item inside a column
3. Keep state in `App.jsx`:
   - `App.jsx` stores the task list and drag state
4. Add add-task flow:
   - form input for title
   - add new tasks to `todo`
5. Add drag-and-drop:
   - `onDragStart` stores the task id
   - `onDragOver` enables drop
   - `onDrop` updates the task status

## What to keep in mind

- Use `useState` for the task list and drag state.
- Keep `App.jsx` as the main state owner.
- Keep UI components presentational.
- Use descriptive names: `App`, `AddTask`, `Column`.

## Interview cheat sheet

When explaining your solution, follow this pattern:

1. `Data model`
   - `Task` has `id`, `title`, `status`.
2. `UI structure`
   - `App` owns the page and add-task form.
   - `TaskBoard` maps status lanes to columns.
   - `TaskColumn` handles drag/drop and shows task cards.
3. `State management`
   - `useTaskBoard` stores tasks and provides `addTask` and `moveTask`.
4. `Drag and drop`
   - `dragstart` sends `task.id`.
   - `dragover` calls `event.preventDefault()`.
   - `drop` reads the task id and changes status.
5. `Reusable components`
   - `TaskCard` only renders one item.
   - `TaskColumn` is a generic lane.
   - `TaskBoard` composes columns.

## Run the app

1. Install dependencies from the root project:
   ```bash
   npm install
   ```
2. Start Vite:
   ```bash
   npm run dev
   ```
3. Open in the browser:
   ```text
   http://127.0.0.1:5173/task-management/index.html
   ```

## Why this structure

- `App.jsx` keeps the core logic simple.
- `AddTask.jsx` handles task creation.
- `Column.jsx` handles lane rendering and drag/drop.
- Drag-and-drop uses native HTML events, which is easy to explain in an interview.
