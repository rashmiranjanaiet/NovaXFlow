"use client";

import {
  FormEvent,
  MouseEvent,
  SVGProps,
  useEffect,
  useRef,
  useState,
} from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGES: Message[] = [];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const allMessages = [...messages, userMessage];
      const firstUserIndex = allMessages.findIndex((m) => m.role === "user");
      const fromFirstUser =
        firstUserIndex === -1 ? [userMessage] : allMessages.slice(firstUserIndex);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: fromFirstUser.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.message },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            err instanceof Error
              ? `Sorry, something went wrong: ${err.message}`
              : "Sorry, something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleCopyMessage(content: string) {
    navigator.clipboard.writeText(content).catch(() => {
      // Clipboard may be blocked in some browsers; ignore and continue.
    });
  }

  return (
    <div className="gpt-app" role="application" aria-label="NovaXFlow chat">
      <aside className="left-rail" aria-label="Primary navigation">
        <button type="button" className="rail-button rail-brand" aria-label="NovaXFlow home">
          <SparkIcon />
        </button>

        <div className="rail-group">
          <button type="button" className="rail-button" aria-label="New chat">
            <ComposeIcon />
          </button>
          <button type="button" className="rail-button" aria-label="Search chat">
            <SearchIcon />
          </button>
          <button type="button" className="rail-button" aria-label="Library">
            <LibraryIcon />
          </button>
          <button type="button" className="rail-button" aria-label="Folders">
            <FolderIcon />
          </button>
        </div>

        <button type="button" className="profile-pill" aria-label="Profile">
          NV
        </button>
      </aside>

      <main className="chat-panel">
        <header className="panel-topbar">
          <button type="button" className="model-switch" aria-label="Select model">
            NovaXFlow <span>Auto</span>
            <ChevronDownIcon />
          </button>

          <div className="topbar-actions">
            <button type="button" className="topbar-button topbar-share" aria-label="Share chat">
              <ShareOutIcon />
              Share
            </button>
            <button type="button" className="topbar-button" aria-label="More options">
              <MoreIcon />
            </button>
          </div>
        </header>

        <section className="chat-scroll" aria-label="Conversation panel">
          <div className="chat-column" role="log" aria-live="polite" aria-label="Chat messages">
            {messages.map((msg, i) => {
              const firstAssistantIndex = messages.findIndex((entry) => entry.role === "assistant");
              const isIntro = msg.role === "assistant" && i === firstAssistantIndex;

              return (
                <div key={i} className={`chat-row ${msg.role}`}>
                  {msg.role === "user" ? (
                    <div className="user-bubble">{msg.content}</div>
                  ) : (
                    <div className="assistant-message-wrap">
                      <div className="assistant-message">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => <p>{children}</p>,
                            a: ({ href, children }) => (
                              <a href={href} target="_blank" rel="noopener noreferrer">
                                {children}
                              </a>
                            ),
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>

                      {isIntro && (
                        <div className="assistant-actions" aria-label="Message actions">
                          <ActionButton label="Copy" onClick={() => handleCopyMessage(msg.content)}>
                            <CopyIcon />
                          </ActionButton>
                          <ActionButton label="Like" onClick={noop}>
                            <ThumbUpIcon />
                          </ActionButton>
                          <ActionButton label="Dislike" onClick={noop}>
                            <ThumbDownIcon />
                          </ActionButton>
                          <ActionButton label="Share" onClick={noop}>
                            <ShareOutIcon />
                          </ActionButton>
                          <ActionButton label="Regenerate" onClick={noop}>
                            <RetryIcon />
                          </ActionButton>
                          <ActionButton label="More" onClick={noop}>
                            <MoreIcon />
                          </ActionButton>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="chat-row assistant" role="status" aria-live="polite" aria-label="NovaXFlow is thinking">
                <div className="assistant-message-wrap">
                  <div className="loading-indicator">
                    <span className="loading-dot" />
                    <span className="loading-dot" />
                    <span className="loading-dot" />
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </section>

        <form className="composer-dock" onSubmit={handleSubmit}>
          <div className="composer-shell">
            <button type="button" className="composer-icon" aria-label="Add" onClick={noop}>
              <PlusIcon />
            </button>
            <input
              type="text"
              aria-label="Message input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything"
              disabled={loading}
              autoComplete="off"
              enterKeyHint="send"
              className="composer-input"
            />
            <button type="button" className="composer-icon" aria-label="Voice input" onClick={noop}>
              <MicIcon />
            </button>
            <button
              type="submit"
              aria-label="Send message"
              disabled={loading || !input.trim()}
              className="composer-send"
            >
              <WaveformIcon />
            </button>
          </div>
          <p className="composer-note">NovaXFlow can make mistakes. Check important info.</p>
        </form>
      </main>
    </div>
  );
}

interface ActionButtonProps {
  children: React.ReactNode;
  label: string;
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
}

function ActionButton({ children, label, onClick }: ActionButtonProps) {
  return (
    <button type="button" className="action-button" aria-label={label} title={label} onClick={onClick}>
      {children}
    </button>
  );
}

function noop(e: MouseEvent<HTMLButtonElement>) {
  e.preventDefault();
}

function SparkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12.8 2.3a1 1 0 0 0-1.6 0L8.5 5.9 4.1 6.5a1 1 0 0 0-.55 1.7l3.2 3.1-.75 4.4a1 1 0 0 0 1.45 1.06L12 14.4l4.53 2.38A1 1 0 0 0 18 15.7l-.74-4.4 3.2-3.1a1 1 0 0 0-.56-1.7l-4.4-.64z" />
    </svg>
  );
}

function ComposeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M3 17.25V21h3.75L18.8 8.95l-3.75-3.75z" />
      <path d="M20.7 7.04a1 1 0 0 0 0-1.42l-2.32-2.32a1 1 0 0 0-1.42 0l-1.82 1.82 3.75 3.75z" />
    </svg>
  );
}

function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M10 2a8 8 0 1 0 5.29 14l4.36 4.35 1.41-1.41-4.35-4.36A8 8 0 0 0 10 2m0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12" />
    </svg>
  );
}

function LibraryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14H6a2 2 0 0 0-2 2z" />
      <path d="M14 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v16H8a2 2 0 0 1 2-2h4z" />
    </svg>
  );
}

function FolderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M10 4 8 6H4a2 2 0 0 0-2 2v8a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-7z" />
    </svg>
  );
}

function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M7 10.5 12 15l5-4.5-1.4-1.5L12 12.3 8.4 9z" />
    </svg>
  );
}

function CopyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M16 1H5a2 2 0 0 0-2 2v13h2V3h11z" />
      <path d="M19 5H9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m0 16H9V7h10z" />
    </svg>
  );
}

function ThumbUpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M2 10h4v12H2z" />
      <path d="M22 10.6c0-.83-.67-1.5-1.5-1.5h-6.1l.92-4.4.03-.32a1.5 1.5 0 0 0-.44-1.06L14.2 2 7.6 8.62A2 2 0 0 0 7 10v10a2 2 0 0 0 2 2h8a2 2 0 0 0 1.85-1.23l3-7A1.5 1.5 0 0 0 22 12z" />
    </svg>
  );
}

function ThumbDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M2 2h4v12H2z" />
      <path d="M22 13.4c0 .83-.67 1.5-1.5 1.5h-6.1l.92 4.4.03.32c0 .4-.16.78-.44 1.06l-.71.72-6.6-6.62A2 2 0 0 1 7 14V4a2 2 0 0 1 2-2h8a2 2 0 0 1 1.85 1.23l3 7c.1.24.15.5.15.77" />
    </svg>
  );
}

function ShareOutIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M14 3h7v7h-2V6.41l-8.29 8.3-1.42-1.42 8.3-8.29H14z" />
      <path d="M5 5h6v2H7v10h10v-4h2v6H5z" />
    </svg>
  );
}

function RetryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 6V3L8 7l4 4V8c2.76 0 5 2.24 5 5 0 .7-.15 1.37-.42 1.97l1.46 1.46A6.98 6.98 0 0 0 19 13c0-3.87-3.13-7-7-7" />
      <path d="M12 18c-2.76 0-5-2.24-5-5 0-.7.15-1.37.42-1.97L5.96 9.57A6.98 6.98 0 0 0 5 13c0 3.87 3.13 7 7 7v3l4-4-4-4z" />
    </svg>
  );
}

function MoreIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  );
}

function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M19 11H13V5h-2v6H5v2h6v6h2v-6h6z" />
    </svg>
  );
}

function MicIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3" />
      <path d="M17 11a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11z" />
    </svg>
  );
}

function WaveformIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect x="3" y="8" width="2" height="8" rx="1" />
      <rect x="7" y="5" width="2" height="14" rx="1" />
      <rect x="11" y="10" width="2" height="4" rx="1" />
      <rect x="15" y="4" width="2" height="16" rx="1" />
      <rect x="19" y="7" width="2" height="10" rx="1" />
    </svg>
  );
}
