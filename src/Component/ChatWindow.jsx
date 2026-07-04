import React, { useEffect, useState } from 'react';
import '../Style/ChatWindow.css';
import { FaRegSmile } from "react-icons/fa";
import EmojiPicker from 'emoji-picker-react';


const ChatWindow = ({ selectedUser }) => {



  const [allChat, setAllChat] = useState(() => {
    const savedchat = localStorage.getItem("allchats")

    if (savedchat) {
      return JSON.parse(savedchat)
    }

    return {
      1: [
        {
          id: 1,
          sender: "other",
          text: "Hi John 👋",
          time: "10:00 AM",
        },
      ],

      2: [
        {
          id: 1,
          sender: "other",
          text: "Hello Sarah 😊",
          time: "11:00 AM",
        },
      ],

      3: [
        {
          id: 1,
          sender: "other",
          text: "How are you David?",
          time: "12:00 PM",
        },
      ],
    }
  })

  useEffect(() => {
    localStorage.setItem("allchats", JSON.stringify(allChat))
  }, [allChat])

  const [input, setInput] = useState("")
  const [showEmoji, setShowEmoji] = useState(false)

  if (!selectedUser) {
    return (
      <div className='chat-window empty'>
        <h3>Select User To Start Chatting</h3>
      </div>
    )
  }
  const sentMessage = () => {
    if (!input.trim()) return

    const newMessage = {
      id: Date.now(),
      text: input,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    }
    setAllChat((prev) => ({
      ...prev,
      [selectedUser.id]: [
        ...(prev[selectedUser.id] || []),
        newMessage
      ]
    }))

    setInput("")
  }
  const onEmojiClick = (emojiData) => {
    setInput((prev) => prev + emojiData.emoji)
  }
  const currentMessage = allChat[selectedUser?.id] || []
  return (
    <div className='chat-window'>
      <div className="chat-head">
        <div className="chat-left">
          <img src={`https://i.pravatar.cc/150?img=${selectedUser.id}`} alt={selectedUser.name} />
        </div>
        <div>
          <h3>{selectedUser.name}</h3>
          <span className='chat-online'>🟢 online</span>
        </div>
      </div>

      {/* chat body */}
      <div className="chat-body">
        {currentMessage.map((msg) => {
          return (
            <div className={`message ${msg.sender == 'me' ? "sent" : "received"}`}>
              <div className='bubble'>
                <p>{msg.text}</p>
                <span>{msg.time}</span>
              </div>
            </div>
          )
        })}
      </div>
      {/* input box  */}

      <div className="chat-input">

        {showEmoji && (
          <div className='emoji-picker'>
            <EmojiPicker onEmojiClick={onEmojiClick} />
          </div>
        )}

        <button className='emoji-btn' onClick={() => setShowEmoji(!showEmoji)}>
          <FaRegSmile />
        </button>
        <input
          type="text"
          placeholder='Type Message...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sentMessage()}
        />
        <button onClick={sentMessage}>Send
        </button>
      </div>


    </div>



  )
}

export default ChatWindow