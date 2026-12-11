import { Send } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "../../data/portfolio";
import { Button } from "../ui/Button";

const field =
  "w-full rounded-[10px] border border-line bg-page px-3 text-[15px] text-fg placeholder:text-fg-3 transition-colors duration-150 ease-out hover:border-line-strong focus:border-accent focus:outline-none";

/**
 * No backend needed: the form composes the message and opens the visitor's email app.
 * Swap handleSubmit for a fetch() to Formspree, Supabase or your own API later.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = topic.trim() || `Hello from ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-fg-2">Name</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${field} h-11`} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-fg-2">Topic</span>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Web app, AI feature…" className={`${field} h-11`} />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-fg-2">Message</span>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are you building, and where can I help?"
          className={`${field} resize-y py-3 leading-relaxed`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">
          <Send className="size-4" strokeWidth={1.5} />
          Send message
        </Button>
        <p className="text-xs text-fg-3">Opens your email app with the message filled in</p>
      </div>
    </form>
  );
}
