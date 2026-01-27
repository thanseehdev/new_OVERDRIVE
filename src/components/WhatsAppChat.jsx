import React from "react";
import "../components/WhatsAppChat.css";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppChat = () => {
  const phoneNumber = "919745507607"; // ✅ Replace with your number (country code + number)
  const message = "Hello! I would like to know more about New overDrive services.";

  const handleClick = () => {
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="whatsapp-chat" onClick={handleClick}>
      <FaWhatsapp className="whatsapp-icon" />
      <div className="chat-tooltip">Chat with us</div>
    </div>
  );
};

export default WhatsAppChat;