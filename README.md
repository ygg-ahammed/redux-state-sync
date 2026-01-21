# Next.js 14 Redux State Sync Demo

This is a [Next.js](https://nextjs.org) project demonstrating cross-tab state synchronization using Redux Toolkit and redux-state-sync.

## Features

- **Next.js 14** with App Router
- **Redux Toolkit** for state management
- **redux-state-sync** for automatic state synchronization across browser tabs
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- Two example features:
  - Counter with increment/decrement operations
  - Todo list with add/toggle/delete operations

## How It Works

The app uses `redux-state-sync` middleware to automatically broadcast Redux actions across browser tabs using the BroadcastChannel API. When you perform an action in one tab, the state updates in all open tabs simultaneously.

## Getting Started

### Install dependencies:

```bash
npm install
```

### Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Testing Cross-Tab Synchronization

1. Open the app in multiple browser tabs
2. Interact with the counter or todo list in one tab
3. Watch the state automatically sync across all tabs in real-time!

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Redux Provider
│   └── page.tsx            # Home page with Counter and TodoList
├── components/
│   ├── Counter.tsx         # Counter component
│   ├── TodoList.tsx        # Todo list component
│   └── ReduxProvider.tsx   # Client-side Redux Provider wrapper
└── store/
    ├── store.ts            # Redux store configuration with redux-state-sync
    ├── counterSlice.ts     # Counter slice
    ├── todoSlice.ts        # Todo slice
    └── hooks.ts            # Typed Redux hooks
```

## Key Technologies

- **Next.js 14**: React framework with App Router
- **Redux Toolkit**: Official Redux toolset
- **redux-state-sync**: Middleware for cross-tab state synchronization
- **TypeScript**: Static type checking
- **Tailwind CSS**: Utility-first CSS framework

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [redux-state-sync](https://github.com/aohua/redux-state-sync)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
