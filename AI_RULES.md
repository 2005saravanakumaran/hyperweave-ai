# AI Development Rules & Tech Stack

## Tech Stack
- **Framework**: Next.js 16.2.1 (App Router)
- **Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/UI (built on Radix UI)
- **Icons**: Lucide React
- **Deployment**: Vercel

## Library Usage Rules
- **Styling**: Use Tailwind CSS utility classes for all styling. Avoid custom CSS files unless absolutely necessary for complex animations or third-party overrides.
- **Components**: Prioritize using existing Shadcn/UI components. If a new component is needed, build it using Radix UI primitives and Tailwind CSS.
- **Icons**: Use `lucide-react` for all iconography to maintain consistency.
- **Routing**: Use the Next.js App Router (`app/` directory). Follow the file-based routing conventions (page.tsx, layout.tsx, loading.tsx).
- **Data Fetching**: Prefer Server Components for data fetching. Use Client Components only when interactivity (hooks, event listeners) is required.
- **State Management**: Use React's built-in hooks (`useState`, `useContext`, `useReducer`) for state management. Avoid adding external state libraries unless the complexity justifies it.
- **Type Safety**: Ensure all components and functions are properly typed with TypeScript. Avoid using `any`.