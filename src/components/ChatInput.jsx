import { useState } from 'react'
import Chatbot from '../assets/chatbot'
import './ChatInput.css';

function ChatInput({chatMessages, setChatMessages}) {
	const [inputText, setInputText] = useState('');

	function sendMessageOnKeyDown(event) {
		if(event.key === 'Enter') {
			sendMessage();
		}
		if(event.key === 'Escape') {
			setInputText('');
		}
	}

	function saveInputText(event) {
		setInputText(
			event.target.value
		);
	}

	async function sendMessage() {
		const newChatMessages = [ 
			...chatMessages, {
				message : inputText,
				sender: 'user',
				key: crypto.randomUUID()
			}
		]
		setChatMessages(newChatMessages);
		setInputText('');

		setChatMessages([ 
			...newChatMessages, {
				message : 'Loading...',
				sender: 'robot',
				key: crypto.randomUUID()
			}
		]);
		
		const response = await Chatbot.getResponseAsync(inputText)

		setChatMessages([...newChatMessages,
			{
			message : response,
			sender: 'robot',
			key: crypto.randomUUID()
			}
		])	
	}

	return (
		<div className='chat-input-container'>
			<input 
				placeholder='Type a message' 
				className='chat-input' 
				onChange={saveInputText}
				value={inputText}
				onKeyDown={sendMessageOnKeyDown}
			/>
			<button className='chat-send-button' onClick={sendMessage}>Send</button>
		</div>
	);
}

export default ChatInput;