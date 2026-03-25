import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, PlusCircle, Sparkles } from "lucide-react";

type Todo = { id: number; text: string; done: boolean };

enum FilterState {
  All = "All",
  Active = "Active",
  Done = "Done",
}

function App() {
  const [items, setItems] = useState<Todo[]>([]);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState<FilterState>(FilterState.All);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filter === FilterState.Active) return !item.done;
      if (filter === FilterState.Done) return item.done;
      return true;
    });
  }, [items, filter]);

  const addTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    setItems((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ]);
    setDraft("");
  };

  const toggleDone = (id: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <section className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
        <header className="mb-6 flex items-center gap-2 text-slate-800">
          <Sparkles className="h-6 w-6 text-indigo-500" />
          <h1 className="text-2xl font-bold">Sebenene Todo App</h1>
        </header>

        <form className="flex gap-2" onSubmit={addTodo}>
          <input
            aria-label="New todo"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a task (e.g., finish README)"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <PlusCircle className="h-4 w-4" />
            Add
          </button>
        </form>

        <div className="mt-4 flex gap-2">
          {Object.values(FilterState).map((value) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`rounded-md px-3 py-1 text-sm font-medium transition ${
                filter === value
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
              aria-pressed={filter === value}
            >
              {value}
            </button>
          ))}
        </div>

        <ul className="mt-5 space-y-2">
          {filteredItems.length === 0 ? (
            <li className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-slate-500">
              No tasks yet. Add one above.
            </li>
          ) : (
            filteredItems.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleDone(todo.id)}
                    className="h-4 w-4"
                  />
                  <span className={todo.done ? "line-through text-slate-400" : "text-slate-800"}>
                    {todo.text}
                  </span>
                </label>
                {todo.done && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
              </li>
            ))
          )}
        </ul>

        <footer className="mt-4 text-sm text-slate-500">
          {items.filter((item) => !item.done).length} task(s) left • {items.length} total
        </footer>
      </section>
    </main>
  );
}

export default App;
