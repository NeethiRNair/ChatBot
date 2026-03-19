import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import './ChatMessages.css';

function ChatMessages({chatMessages}) {
    const chatMessagesRef = useRef(null);
    useEffect(() => {
        const containerElement = chatMessagesRef.current;
        if (containerElement) {
            containerElement.scrollTop = containerElement.scrollHeight;
        }
    }, [chatMessages]);

	return (
		<div className="chat-messages-container" ref={chatMessagesRef}>
			{chatMessages.map((messageEl) => {
				return (
				<ChatMessage 
					message={messageEl.message} 
					sender={messageEl.sender}
					key={messageEl.key}
				/>
				)}
			)}
		</div>
	);
}

export default ChatMessages;