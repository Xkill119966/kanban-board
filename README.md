# Kanban Board - React Application

A modern, responsive Kanban board application built with React, TypeScript, and Zustand. Features drag-and-drop functionality, real-time state management, and mobile-optimized interactions.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable
- **Styling**: Tailwind CSS, CSS Modules
- **Build Tool**: Vite
- **Testing**: Vitest, React Testing Library

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd kiro-kanban-board

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

**Why Zustand Won:**

- **Simplicity**: No actions, reducers, or providers needed
- **Performance**: Automatic optimization with selective subscriptions
- **Bundle Size**: 4x smaller than Redux Toolkit
- **Developer Experience**: Less boilerplate, faster development

#### **Zustand vs Context API**

| Aspect          | Zustand ✅       | Context API            |
| --------------- | ---------------- | ---------------------- |
| **Performance** | Optimized        | Re-render issues       |
| **Scalability** | Excellent        | Poor for complex state |
| **Boilerplate** | Minimal          | High                   |
| **Testing**     | Easy             | Complex                |
| **Persistence** | Built-in support | Manual implementation  |

**Why Zustand Won:**

- **No Provider Hell**: Direct store access without nested providers
- **Selective Subscriptions**: Components only re-render when relevant state changes
- **Better Performance**: Avoids Context API's re-render cascade issues

#### **Zustand vs Recoil**

| Aspect                  | Zustand ✅  | Recoil           |
| ----------------------- | ----------- | ---------------- |
| **Stability**           | Stable      | Experimental     |
| **Bundle Size**         | Small       | Large            |
| **Complexity**          | Simple      | Complex          |
| **Facebook Dependency** | Independent | Facebook-owned   |
| **Community**           | Growing     | Uncertain future |

**Why Zustand Won:**

- **Production Ready**: Stable and battle-tested
- **Framework Agnostic**: Not tied to Facebook's ecosystem
- **Simpler Mental Model**: Easier to understand and debug
