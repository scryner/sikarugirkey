import { useState, useEffect, useRef } from "react";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";
import { getCurrentWindow } from "@tauri-apps/api/window";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus on input whenever the window gains focus
    const unlisten = getCurrentWindow().onFocusChanged(({ payload: focused }) => {
      if (focused) {
        inputRef.current?.focus();
        // Optional: Select all text on focus?
        inputRef.current?.select();
      }
    });
    return () => {
      unlisten.then((f) => f());
    };
  }, []);

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    // If strictly "Enter", we try to submit even if composing.

    if (e.key === "Enter") {
      if (e.nativeEvent.isComposing) {
        return;
      }

      e.preventDefault();
      try {
        await writeText(input);
        await getCurrentWindow().hide();
        setInput("");
      } catch (err) {
        console.error(err);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      await getCurrentWindow().hide();
    }
  };

  return (
    <div className="container" data-tauri-drag-region>
      <div className="search-icon" data-tauri-drag-region>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </div>
      <input
        ref={inputRef}
        autoFocus
        type="text"
        placeholder="Type to copy..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        spellCheck={false}
      />
      <div className="badge">Use Option+I to toggle</div>
    </div>
  );
}

export default App;
