import { useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaPaperPlane, FaRobot, FaTimes } from "react-icons/fa";
import { AuthContext } from "../context/AuthContextValue";
import API, { getApiErrorMessage } from "../services/api";

const WELCOME_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm Chatey, your AI study buddy. Ask me anything about your courses, coding, or assignments — I'll help with small doubts.",
};

function Chatey() {
  const location = useLocation();
  const { user } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  const isStudentArea =
    user?.role === "student" &&
    !location.pathname.startsWith("/trainer") &&
    !["/login", "/register", "/"].includes(location.pathname);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  if (!isStudentArea) {
    return null;
  }

  const sendMessage = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMessage = { role: "user", content: text };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const history = nextMessages
        .slice(0, -1)
        .filter((msg) => msg.content !== WELCOME_MESSAGE.content);

      const res = await API.post("/chatey", {
        message: text,
        history,
      });

      setMessages((current) => [
        ...current,
        { role: "assistant", content: res.data.reply },
      ]);
    } catch (err) {
      const status = err?.response?.status;
      const fallback =
        status === 404
          ? "Chatey service not found. Restart the backend: cd Backend && npm run dev"
          : "Chatey could not reply right now";
      setError(getApiErrorMessage(err, fallback));
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Sorry, I could not connect right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`chatey-widget ${open ? "open" : ""}`}>
      {open && (
        <div className="chatey-panel">
          <header className="chatey-header">
            <div className="chatey-header-info">
              <span className="chatey-avatar">
                <FaRobot />
              </span>
              <div>
                <strong>Chatey</strong>
                <span>AI study assistant</span>
              </div>
            </div>
            <button
              type="button"
              className="chatey-close"
              onClick={() => setOpen(false)}
              aria-label="Close Chatey"
            >
              <FaTimes />
            </button>
          </header>

          <div className="chatey-messages">
            {messages.map((msg, index) => (
              <div
                key={`${msg.role}-${index}`}
                className={`chatey-message ${msg.role}`}
              >
                {msg.content}
              </div>
            ))}

            {loading && (
              <div className="chatey-message assistant typing">
                Chatey is thinking...
              </div>
            )}

            {error && <p className="chatey-error">{error}</p>}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatey-input-row" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask Chatey a doubt..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chatey-fab"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close Chatey" : "Open Chatey"}
      >
        <FaRobot />
        <span>Chatey</span>
      </button>
    </div>
  );
}

export default Chatey;
