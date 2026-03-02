import { useState } from "react";
import "./styles.css";

export default function App() {
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hello 👋 Ask me about my skills or projects." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([
      ...messages,
      { from: "user", text: input },
      { from: "ai", text: "AI response will be connected later." },
    ]);
    setInput("");
  };

  return (
    <div className="page">
      {/* HERO SECTION (ONLY IMAGE + AI LOGO) */}
      <section className="hero">
        <div className="orbit">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="center-ai">AI</div>
      </section>

      {/* CONTENT SECTION */}
      <section className="content">
        <img src="/profile.jpg" alt="Tarak Aramudu" className="profile-img" />

        <h2 className="name">Taraka Ramudu</h2>

        <h1>AI Resume Website</h1>
        <p>This AI assistant explains my skills, projects, and experience.</p>

        <div className="buttons">
          <button>View Resume</button>
          <button className="outline">My Projects</button>
        </div>
      </section>

      {/* CHAT SECTION */}
      <section className="chat-section">
        <h2>Chat with My AI</h2>

        <div className="chat-box">
          <div className="messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="input-area">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      </section>
    </div>
  );
}
