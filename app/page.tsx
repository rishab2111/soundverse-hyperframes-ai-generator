"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Welcome to Soundverse AI. Describe the video you want to create.",
    },
  ]);

  const [input, setInput] = useState("");

  const [previewHtml, setPreviewHtml] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const messagesEndRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");

    try {
      setLoading(true);

      const response = await fetch(
        "/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            message: userMessage,
            previousHtml: previewHtml,
          }),
        }
      );

      const data = await response.json();

      const aiResponse =
        data.message ||
        "Failed to generate response";

      const cleanedHtml = aiResponse
        .replace(/```html/g, "")
        .replace(/```/g, "")
        .trim();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Composition generated successfully.",
        },
      ]);

      setPreviewHtml(cleanedHtml);

      setLoading(false);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong.",
        },
      ]);

      setLoading(false);
    }
  };

  return (
    <main className="h-screen overflow-hidden bg-black text-white">
      <div className="flex h-full">

        {/* Sidebar */}
        <aside className="w-72 border-r border-white/10 bg-zinc-950 p-4">

          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              Soundverse AI
            </h1>

            <p className="text-sm text-zinc-400">
              Hyperframes Video Generator
            </p>
          </div>

          <div className="space-y-3">

            <div className="rounded-xl bg-zinc-900 p-3">
              <p className="text-sm font-medium">
                New Composition
              </p>
            </div>

            <div className="rounded-xl bg-zinc-900 p-3">
              <p className="text-sm font-medium">
                AI Motion Studio
              </p>
            </div>

          </div>
        </aside>

        {/* Chat */}
        <section className="flex flex-1 flex-col border-r border-white/10">

          {/* Header */}
          <div className="border-b border-white/10 p-4">
            <h2 className="text-lg font-semibold">
              AI Video Assistant
            </h2>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-6">

            {messages.map(
              (message, index) => (
                <div
                  key={index}
                  className={`max-w-xl rounded-2xl p-4 ${
                    message.role === "user"
                      ? "ml-auto bg-white text-black"
                      : "bg-zinc-900 text-zinc-300"
                  }`}
                >
                  <p className="text-sm break-words">
                    {message.content}
                  </p>
                </div>
              )
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Input */}
          <div className="border-t border-white/10 p-4">

            <div className="flex gap-3">

              <input
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
                className="flex-1 rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 outline-none"
                placeholder="Describe your video..."
              />

              <button
                onClick={handleSend}
                className="rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:opacity-80"
              >
                Send
              </button>

            </div>

            {/* Presets */}
            <div className="mt-4 flex flex-wrap gap-2">

              {[
                "Luxury car commercial",
                "Cyberpunk trailer",
                "Futuristic product reveal",
                "Cinematic sports intro",
              ].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() =>
                    setInput(prompt)
                  }
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400 hover:bg-zinc-900"
                >
                  {prompt}
                </button>
              ))}

            </div>

          </div>
        </section>

        {/* Preview */}
        <section className="w-[40%] bg-zinc-950">

          {/* Header */}
          <div className="border-b border-white/10 p-4">
            <h2 className="text-lg font-semibold">
              Live Preview
            </h2>
          </div>

          {/* Preview Area */}
          <div className="flex h-[calc(100%-73px)] items-center justify-center p-6">

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">

              {/* Download */}
              <div className="absolute right-4 top-4 z-20">

                <button
                  onClick={() => {
                    const blob =
                      new Blob(
                        [previewHtml],
                        {
                          type: "text/html",
                        }
                      );

                    const url =
                      URL.createObjectURL(
                        blob
                      );

                    const a =
                      document.createElement(
                        "a"
                      );

                    a.href = url;

                    a.download =
                      "composition.html";

                    a.click();
                  }}
                  className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
                >
                  Download
                </button>

              </div>

              {/* Loading */}
              {loading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/80">

                  <p className="animate-pulse text-sm text-zinc-400">
                    Generating cinematic
                    preview...
                  </p>

                </div>
              )}

              {/* Empty */}
              {!previewHtml &&
                !loading && (
                  <div className="absolute inset-0 flex items-center justify-center text-zinc-500">
                    Describe a cinematic
                    scene to generate
                    preview
                  </div>
                )}

              {/* Preview */}
              {previewHtml && (
                <iframe
                  title="preview"
                  className="h-full w-full rounded-2xl bg-black"
                  srcDoc={previewHtml}
                />
              )}

            </div>

          </div>
        </section>

      </div>
    </main>
  );
}