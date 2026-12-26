"use client";

import { deletePost } from "./actions";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deletePost}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}"? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50">
        Delete<span className="sr-only"> {title}</span>
      </button>
    </form>
  );
}
