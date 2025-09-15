import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [boyAccepted, setBoyAccepted] = useState(false);
  const [girlAccepted, setGirlAccepted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const messagesEndRef = useRef(null); // 👈 reference to bottom of chat

  const isMatch = boyAccepted && girlAccepted;

  const handleAccept = (side) => {
    if (side === "boy") setBoyAccepted(true);
    if (side === "girl") setGirlAccepted(true);
  };

  const handleReject = () => {
    setBoyAccepted(false);
    setGirlAccepted(false);
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;

    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setMessages([...messages, { text: newMessage, sender: user, time }]);
    setNewMessage("");
  };

  // 👇 Auto-scroll to the latest message when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!user) {
    return (
      <div className="login-screen">
        <h2>🌸 Welcome to MatchMaker</h2>
        <button onClick={() => setUser("Boy's Family")}>👨‍👩‍👦 Boy's Family</button>
        <button onClick={() => setUser("Girl's Family")}>👨‍👩‍👧 Girl's Family</button>
      </div>
    );
  }

  return (
    <div className="App">
      <nav className="navbar">
        <button onClick={() => setPage("home")}>🏠 Home</button>
        <button onClick={() => setPage("profiles")}>👤 Profiles</button>
        <button onClick={() => setPage("chat")}>💬 Chat</button>
        <button onClick={() => setUser(null)}>🚪 Logout</button>
      </nav>

      {page === "home" && (
        <header className="App-header">
          <h1>🌟 Family Matchmaking 🌟</h1>
          <p>Helping families connect with hope and trust 💚</p>
        </header>
      )}

      {page === "profiles" && (
        <div className="profiles-page">
          <h2>Candidate Profiles</h2>

          <div className="profile-card">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Boy"
            />
            <h3>Arslan</h3>
            <p>📍 Lahore, Pakistan</p>
            <p>💼 Software Engineer</p>
            <button onClick={() => handleAccept("boy")}>✔ Accept</button>
            <button onClick={handleReject}>❌ Reject</button>
          </div>

          <div className="profile-card">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Girl"
            />
            <h3>Ayesha</h3>
            <p>📍 Karachi, Pakistan</p>
            <p>🎓 Medical Student</p>
            <button onClick={() => handleAccept("girl")}>✔ Accept</button>
            <button onClick={handleReject}>❌ Reject</button>
          </div>

          {isMatch && (
            <div className="match-screen">
              <div className="flower"></div>
              <h2>🌸 It's a Match! 🌸</h2>
              <p>A new journey of hope begins 💚</p>
            </div>
          )}
        </div>
      )}

      {page === "chat" && (
        <div className="chat-box">
          <h2>Family Chat</h2>
          <div className="messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message-bubble ${
                  msg.sender === "Boy's Family" ? "boy-msg" : "girl-msg"
                }`}
              >
                <p>
                  <strong>{msg.sender}:</strong> {msg.text}
                </p>
                <span className="timestamp">{msg.time}</span>
              </div>
            ))}
            {/* 👇 Always scroll to this element */}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
