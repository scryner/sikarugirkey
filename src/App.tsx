import { useState, useEffect, useRef } from "react";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus on input whenever the window gains focus
    const appWindow = getCurrentWindow();
    // Force transparency and disable shadow (shadow handled in Rust usually, but JS can reinforce)
    // Note: setShadow might not be exposed in all versions, checking if method exists or just rely on Rust.
    // However, setBackgroundColor is key.
    appWindow.setBackgroundColor({ red: 0, green: 0, blue: 0, alpha: 0 });

    const unlisten = appWindow.onFocusChanged(({ payload: focused }) => {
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
        await invoke("hide_app");
        setInput("");
      } catch (err) {
        console.error(err);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      await invoke("hide_app");
    }
  };

  return (
    <div className="container" data-tauri-drag-region>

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
