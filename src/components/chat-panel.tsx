"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { FormEvent, useMemo, useState } from "react";

export function ChatPanel() {
  const [input, setInput] = useState("");
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    [],
  );
  const { messages, sendMessage, status, error } = useChat({ transport });
  const busy = status === "submitted" || status === "streaming";

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    sendMessage({ text });
    setInput("");
  }

  return (
    <div className="flex min-h-[70vh] flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface/80 backdrop-blur-sm">
      <div className="border-b border-border px-5 py-4">
        <p className="eyebrow">Demo</p>
        <h1 className="mt-2 font-sans text-2xl tracking-tight">Chat AI</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Endpoint listo en <code className="text-brand">/api/chat</code> con AI
          Gateway.
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-6">
        {messages.length === 0 ? (
          <p className="font-serif text-lg italic text-ink-muted">
            Probá: “¿Cómo ordenamos un proceso de logística en una semana?”
          </p>
        ) : null}

        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "ml-auto max-w-[85%] rounded-2xl bg-brand/15 px-4 py-3 text-sm"
                : "mr-auto max-w-[85%] rounded-2xl border border-border px-4 py-3 text-sm text-ink-muted"
            }
          >
            {message.parts.map((part, index) =>
              part.type === "text" ? (
                <span key={`${message.id}-${index}`}>{part.text}</span>
              ) : null,
            )}
          </div>
        ))}

        {error ? (
          <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent">
            {error.message}. Revisá <code>AI_GATEWAY_API_KEY</code> en{" "}
            <code>.env.local</code>.
          </p>
        ) : null}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex gap-3 border-t border-border p-4"
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Escribí un mensaje…"
          className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none ring-brand/40 placeholder:text-ink-faint focus:ring-2"
          disabled={busy}
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-background transition enabled:hover:brightness-110 disabled:opacity-40"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
