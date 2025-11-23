import { useState, useEffect, useRef } from "react";
import "./Chat.css";

const mockMentors = [
  {
    id: 1,
    name: "Emily Carter",
    img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    status: "online",
  },
  {
    id: 2,
    name: "John Smith",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    status: "offline",
  },
];

export default function Chat() {
  const [selectedMentor, setSelectedMentor] = useState(mockMentors[0]);
  const [chats, setChats] = useState({
    1: [
      {
        id: 1,
        text: "Hello! How can I help you today?",
        sender: "mentor",
        time: "09:00",
        status: "seen",
        date: "2025-11-15",
      },
    ],
    2: [],
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const sendMessage = () => {
    if (input.trim() === "") return;
    const now = new Date();
    const date = now.toISOString().split("T")[0];
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newMsg = {
      id: Date.now(),
      text: input,
      sender: "user",
      time,
      status: "sent",
      date,
    };
    setChats((prev) => ({
      ...prev,
      [selectedMentor.id]: [...prev[selectedMentor.id], newMsg],
    }));
    setInput("");

    // Fake mentor reply
    setIsTyping(true);
    setTimeout(() => {
      const mentorMsg = {
        id: Date.now() + 1,
        text: "Thanks for your message! Let's discuss further.",
        sender: "mentor",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "delivered",
        date,
      };
      setChats((prev) => ({
        ...prev,
        [selectedMentor.id]: [...prev[selectedMentor.id], mentorMsg],
      }));
      setIsTyping(false);
    }, 1500);
  };

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, isTyping, selectedMentor]);

  // Render messages with date separators
  const renderMessages = () => {
    const msgs = chats[selectedMentor.id] || [];
    let lastDate = null;
    return msgs.map((msg) => {
      const dateSeparator =
        msg.date !== lastDate ? (
          <div key={"date-" + msg.id} className="chat-date-separator">
            {msg.date === new Date().toISOString().split("T")[0]
              ? "Today"
              : msg.date}
          </div>
        ) : null;
      lastDate = msg.date;
      return (
        <div key={msg.id}>
          {dateSeparator}
          <div className={`chat-message ${msg.sender}`}>
            <span className="message-text">{msg.text}</span>
            <div className="message-meta">
              <span className="message-time">{msg.time}</span>
              {msg.sender === "user" && (
                <span className="message-status">{msg.status}</span>
              )}
            </div>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="chat-page">
      {/* Sidebar */}
      <div className="chat-sidebar">
        <h3>Mentors</h3>
        <input
          type="text"
          placeholder="Search mentor..."
          className="chat-search"
        />
        <div className="mentor-list">
          {mockMentors.map((mentor) => (
            <div
              key={mentor.id}
              className={`mentor-item ${
                mentor.id === selectedMentor.id ? "active" : ""
              }`}
              onClick={() => setSelectedMentor(mentor)}
            >
              <img src={mentor.img} alt="" />
              <div>
                <p className="mentor-name">{mentor.name}</p>
                <p className={`mentor-status ${mentor.status}`}>
                  {mentor.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat main */}
      <div className="chat-main">
        <div className="chat-header">
          <p>{selectedMentor.name}</p>
          <span>
            {selectedMentor.status === "online" ? "Active now" : "Offline"}
          </span>
        </div>

        <div className="chat-messages">
          {renderMessages()}
          {isTyping && (
            <div className="chat-message mentor typing">
              <span className="message-text">
                Typing<span className="dots">...</span>
              </span>
            </div>
          )}
          <div ref={chatEndRef}></div>
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}
