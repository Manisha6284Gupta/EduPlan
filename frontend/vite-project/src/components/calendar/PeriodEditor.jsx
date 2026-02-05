
import React, { useState, useRef, useEffect } from "react";

function PeriodEditor() {
  const [repeat, setRepeat] = useState("once");
  const [content, setContent] = useState("");
  const [hideEntry, setHideEntry] = useState(false);
  const [lockEntry, setLockEntry] = useState(false);
  const [listening, setListening] = useState(false);

  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
  });

  const editorRef = useRef(null);
  const recognitionRef = useRef(null);

  /* ---------------- FORMATTING ---------------- */

  const applyFormat = (command) => {
    if (!editorRef.current || lockEntry) return;
    editorRef.current.focus();
    document.execCommand(command, false, null);
    updateActiveFormats();
  };

  const updateActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
    });
  };

  /* ---------------- SPEECH TO TEXT ---------------- */

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-IN";
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript;
      editorRef.current.innerHTML += " " + transcript;
      setContent(editorRef.current.innerHTML);
    };

    recognition.onend = () => setListening(false);

    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  /* ---------------- CURSOR TRACKING ---------------- */

  useEffect(() => {
    document.addEventListener("selectionchange", updateActiveFormats);
    return () =>
      document.removeEventListener("selectionchange", updateActiveFormats);
  }, []);

  return (
    <div className="bg-white border rounded-md p-4 grid grid-cols-12 gap-4">
      {/* LEFT */}
      <div className="col-span-8">
        <h2 className="text-lg font-semibold mb-2">
          Tue, Jan 27, 2026 – Period 1
        </h2>

        <div className="mb-3 text-sm">
          This entry should appear
          <select
            value={repeat}
            onChange={(e) => setRepeat(e.target.value)}
            className="border rounded px-2 py-1 ml-2"
          >
            <option value="once">once</option>
            <option value="weekly">weekly</option>
            <option value="monthly">monthly</option>
          </select>
        </div>

        {/* TOOLBAR */}
        <div className="border rounded-t bg-gray-100 p-1 flex gap-1">
          {[
            ["bold", "B", "font-bold"],
            ["italic", "I", "italic"],
            ["underline", "U", "underline"],
          ].map(([cmd, label, style]) => (
            <button
              key={cmd}
              onClick={() => applyFormat(cmd)}
              className={`px-2 border rounded ${style} ${
                activeFormats[cmd] ? "bg-blue-500 text-white" : "bg-white"
              }`}
            >
              {label}
            </button>
          ))}

          <button
            onClick={listening ? stopListening : startListening}
            className={`px-2 border rounded ${
              listening ? "bg-red-500 text-white" : "bg-white"
            }`}
          >
            🎤 {listening ? "Stop" : "Speak"}
          </button>
        </div>

        {/* EDITOR */}
        <div
          ref={editorRef}
          contentEditable={!lockEntry}
          className={`w-full h-64 border border-t-0 rounded-b p-2 focus:outline-none ${
            lockEntry ? "bg-gray-100 cursor-not-allowed" : ""
          }`}
          onInput={(e) => setContent(e.currentTarget.innerHTML)}
          data-placeholder="Write lesson details here..."
          suppressContentEditableWarning
        ></div>

        {/* ACTIONS */}
        <div className="mt-3 flex gap-3">
          <button className="px-4 py-1 bg-green-600 text-white rounded">
            ✔ Save
          </button>
          <button className="px-4 py-1 bg-gray-200 border rounded">
            ✖ Cancel
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="col-span-4">
        <h3 className="font-semibold border-b pb-1 mb-2">Extras</h3>

        <label className="flex gap-2 text-sm mb-2">
          <input
            type="checkbox"
            checked={hideEntry}
            onChange={() => setHideEntry(!hideEntry)}
          />
          Hide this entry when sharing
        </label>

        <label className="flex gap-2 text-sm">
          <input
            type="checkbox"
            checked={lockEntry}
            onChange={() => setLockEntry(!lockEntry)}
          />
          Lock this entry
        </label>
      </div>

      {/* PLACEHOLDER STYLE */}
      <style>
        {`
          [contenteditable][data-placeholder]:empty::before {
            content: attr(data-placeholder);
            color: #9ca3af;
          }
        `}
      </style>
    </div>
  );
}

export default PeriodEditor;
