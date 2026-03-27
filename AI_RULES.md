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
- **Styling**: Use Tailwind CSS utility classes for all styling. Avoid custom CSS files unless absolutely necessary.
- **Components**: Prioritize using existing Shadcn/UI components.
- **Icons**: Use `lucide-react` for all iconography.
- **Routing**: Use the Next.js App Router (`app/` directory).
- **Data Fetching**: Prefer Server Components for data fetching.
- **State Management**: Use React's built-in hooks.
- **Type Safety**: Ensure all components and functions are properly typed.

## Image Handling Rules
- **Standard Images**: Use the `<img>` tag with explicit width and height styles for simple assets.
- **Next.js Image**: Use the `next/image` component for optimized assets.
- **Responsive Images**: Use `style={{ width: "100%", height: "auto" }}` or `style={{ height: "auto" }}` to maintain aspect ratios.
- **Example Patterns**:
  - `<img src="/asset.svg" style={{ width: "100px", height: "auto" }} />`
  - `<Image src="/asset.svg" width={100} height={100} style={{ height: "auto" }} alt="description" />`
</dyad-write path="AI_RULES.md" description="Updating AI_RULES.md with image handling guidelines.">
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
- **Styling**: Use Tailwind CSS utility classes for all styling. Avoid custom CSS files unless absolutely necessary.
- **Components**: Prioritize using existing Shadcn/UI components.
- **Icons**: Use `lucide-react` for all iconography.
- **Routing**: Use the Next.js App Router (`app/` directory).
- **Data Fetching**: Prefer Server Components for data fetching.
- **State Management**: Use React's built-in hooks.
- **Type Safety**: Ensure all components and functions are properly typed.

## Image Handling Rules
- **Standard Images**: Use the `<img>` tag with explicit width and height styles for simple assets.
- **Next.js Image**: Use the `next/image` component for optimized assets.
- **Responsive Images**: Use `style={{ width: "100%", height: "auto" }}` or `style={{ height: "auto" }}` to maintain aspect ratios.
- **Example Patterns**:
  - `<img src="/asset.svg" style={{ width: "100px", height: "auto" }} />`
  - `<Image src="/asset.svg" width={100} height={100} style={{ height: "auto" }} alt="description" />`