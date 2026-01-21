import Counter from "@/components/Counter";
import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Redux State Sync Demo
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Next.js 14 with App Router + Redux Toolkit + redux-state-sync
          </p>
          <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4 mt-6 text-left max-w-2xl mx-auto">
            <h2 className="font-bold text-yellow-800 mb-2">🧪 How to Test:</h2>
            <ol className="list-decimal list-inside space-y-1 text-sm text-yellow-900">
              <li>Open this page in multiple browser tabs</li>
              <li>Make changes in one tab (increment counter, add todos)</li>
              <li>Watch the state automatically sync across all tabs in real-time!</li>
            </ol>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Counter />
          <TodoList />
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>State changes are synchronized across browser tabs using redux-state-sync</p>
        </div>
      </div>
    </div>
  );
}
