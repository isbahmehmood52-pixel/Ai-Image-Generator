import React, { useState } from "react";
import "./ImageGenerator.css";

const ImageGenerator = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: "How may I help you?" },
  ]);

  const [imageUrl, setImageUrl] = useState(null);

  
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setInput("");

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_KEY}`,
          "HTTP-Referer": "http://localhost:5173/",
          "X-Title": "React AI Chatbot",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [{ role: "user", content: userMessage }],
        }),
      });

      const data = await response.json();
      const botReply = data?.choices?.[0]?.message?.content ?? "Something went wrong!";

      setMessages((prev) => [...prev, { role: "bot", text: botReply }]);
    } catch (error) {
      console.error("Chat API Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Error: Could not reach AI server." },
      ]);
    }
  };


  const handleImage = () => {
    if (!input.trim()) return alert("Please enter an image prompt!");

    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(input)}`;

    setImageUrl(url);
  };



  return (
    <div className="main-container">

      {/* HEADER */}
      <div className="header">
        <div className="logo-section">
          <div className="logo"></div>
          <span style={{ fontSize: "18px", fontWeight: 500 }}>
            AI Prompt Generator
          </span>
        </div>

        <div className="stats">
          <div className="stat-item">👁️ 1.8K</div>
          <div className="stat-item">❤️ 148</div>
          <div className="stat-item">💬 6.4K</div>
        </div>
      </div>

      {/* TITLE */}
      <div className="title-section">
        <h1>AI Prompt Generator</h1>
        <p className="subtitle">Chat + Free Image Generation</p>
      </div>

      {/* CHAT MESSAGES */}
      <div className="chat-container">
        {messages.map((msg, index) => (
          <div className="message" key={index}>
            <div className="avatar">{msg.role === "bot" ? "◆" : "👤"}</div>
            <div className="message-content">
              <div className="message-text">{msg.text}</div>
            </div>
          </div>
        ))}
      </div>

      {/* SHOW GENERATED IMAGE */}
      {imageUrl && (
        <div className="image-box">
          <h3>Generated Image:</h3>
          <img
            src={imageUrl}
            alt="AI"
            style={{ width: "100%", borderRadius: "10px", marginTop: "10px" }}
          />
        </div>
      )}

      {/* INPUT + BUTTONS */}
      <div className="input-container">
        <input
          type="text"
          className="input-field"
          placeholder="Type a message or image prompt..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div className="action-buttons">
          <button className="icon-btn" onClick={handleSend}>💬</button>
          <button className="icon-btn send-btn" onClick={handleImage}>🖼️</button>
        </div>
      </div>

    </div>
  );
};

export default ImageGenerator;
