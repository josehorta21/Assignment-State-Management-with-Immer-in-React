# Shopping List with Immer 🛒

React assignment: complex state management using the `useImmer` hook from the Immer library.

## 🚀 Getting Started

Open the folder in Visual Studio Code and run:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## 📂 Project Structure

```
shopping-list-immer/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── main.jsx                    # React entry point
    ├── App.jsx                     # Root component
    ├── App.css
    ├── index.css                   # Global styles
    ├── ShoppingListWithImmer.jsx   # ⭐ Main assignment component
    └── ShoppingListWithImmer.css   # Component styles
```

## ✅ Requirements Met

- `useImmer` imported from `use-immer` package
- State initialized as an array of item objects with `id`, `name`, `quantity`, and `details` (`category`, `notes`)
- **`addItem`** — pushes a new item onto the draft array
- **`updateItem`** — locates item by id in the draft and mutates its properties directly (including nested `details` fields)
- **`removeItem`** — removes an item by id using `splice` on the draft
- UI renders all items with inline-editable fields and a remove button per item

## 🎓 React Concepts Demonstrated

- `useImmer` hook for simplified immutable state management
- Direct mutation of a draft state (Immer handles immutability internally)
- Nested object updates without manual spread operators
- Array manipulation (push, splice, find) on draft state
- Controlled inputs with `onChange` handlers
