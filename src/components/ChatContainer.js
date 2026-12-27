import React, { useEffect, useRef, useState } from "react";
import Logout from "./Logout";
import ChatInput from "./ChatInput";
import { sendMessageRoute, getAllMessageRoute } from "../utils/APIRoutes";
import api from "../utils/api";
import { v4 as uuidv4 } from "uuid";

function ChatContainer({ currrentChat, currentUser, socket }) {
  const [messeges, setMessegse] = useState([]);
  const [arrivalMessage, setArrivalMessage] = useState(null);
  const scrollRef = useRef();
  useEffect(() => {
    abc();
    async function abc() {
      if (currrentChat) {
        const response = await api.post(getAllMessageRoute, {
          to: currrentChat._id,
        });
        setMessegse(response.data);
      }
    }
  }, [currrentChat]);
  const handleSendMsg = async (msg) => {
    await api.post(sendMessageRoute, {
      to: currrentChat._id,
      message: msg,
    });
    socket.current.emit("send-msg", {
      to: currrentChat._id,
      message: msg,
    });
    const msgs = [...messeges];
    msgs.push({ fromSelf: true, message: msg });
    setMessegse(msgs);
  };
  useEffect(() => {
    const connection = socket.current;
    if (!connection || !currrentChat) return;
    const showMessage = ({ from, message }) => {
      // Ignore messages from people whose chat is not open.
      if (from === currrentChat._id) {
        setArrivalMessage({ fromSelf: false, message });
      }
    };
    connection.on("msg-receive", showMessage);
    return () => connection.off("msg-receive", showMessage);
  }, [socket, currrentChat]);
  useEffect(() => {
    arrivalMessage && setMessegse((prev) => [...prev, arrivalMessage]);
  }, [arrivalMessage]);
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behaviour: "smooth" });
  }, [messeges]);
  return (
    <>
      {currrentChat && (
        <div className="ChatContainer">
          <div className="chat-header">
            <div className="user-details">
              <div className="avatar">
                <img
                  src={`data:image/svg+xml;base64,${currrentChat.avatarImage}`}
                  alt="avatar2"
                />
              </div>
              <div className="username">
                <h3>{currrentChat.username}</h3>
              </div>
            </div>
            <Logout />
          </div>
          <div className="chat-messages">
            {messeges.map((msg) => {
              return (
                <div ref={scrollRef} key={uuidv4}>
                  <div
                    className={`message${msg.fromSelf ? "sended" : "received"}`}>
                    <div className="content">
                      <p>{msg.message}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <ChatInput handleSendMsg={handleSendMsg} />
        </div>
      )}
    </>
  );
}

export default ChatContainer;
