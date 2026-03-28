"use client";

import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { FormEvent, useState } from "react";

export function TodoApp() {
  const todos = useQuery(api.todos.list);
  const create = useMutation(api.todos.create);
  const toggle = useMutation(api.todos.toggle);
  const remove = useMutation(api.todos.remove);

  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const text = draft.trim();
    if (!text) return;
    try {
      await create({ text });
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add todo");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-8 px-4 py-12 sm:px-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Todos</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Stored in Convex — updates sync in real time.
        </p>
      </header>

      <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What needs doing?"
          className="min-h-11 flex-1 rounded-lg border border-zinc-200 bg-white px-3.5 text-[15px] outline-none ring-teal-500/40 placeholder:text-zinc-400 focus:border-teal-500 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-teal-400"
          aria-label="New todo"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-lg bg-teal-600 px-5 text-sm font-medium text-white transition hover:bg-teal-500 active:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
        >
          Add
        </button>
      </form>
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}

      <ul className="flex flex-col gap-2">
        {todos === undefined ? (
          <li className="rounded-lg border border-dashed border-zinc-200 px-4 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            Loading…
          </li>
        ) : todos.length === 0 ? (
          <li className="rounded-lg border border-dashed border-zinc-200 px-4 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            No todos yet. Add one above.
          </li>
        ) : (
          todos.map((todo) => (
            <li
              key={todo._id}
              className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggle({ id: todo._id })}
                className="size-4 shrink-0 rounded border-zinc-300 text-teal-600 focus:ring-teal-500 dark:border-zinc-600"
                aria-label={
                  todo.completed ? `Mark "${todo.text}" incomplete` : `Mark "${todo.text}" complete`
                }
              />
              <span
                className={
                  todo.completed
                    ? "flex-1 text-[15px] text-zinc-400 line-through"
                    : "flex-1 text-[15px]"
                }
              >
                {todo.text}
              </span>
              <button
                type="button"
                onClick={() => remove({ id: todo._id })}
                className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/50 dark:hover:text-red-400"
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
