import { useState } from 'react'
import './App.css'
import ChatInput from './components/ChatInput'
import ChatMessages from './components/ChatMessages'

function App() {
	const [chatMessages, setChatMessages] = useState([]);
	const [isLoading, setIsLoading] = useState(false)

	return (
		<div className='app-container'>
			<ChatMessages chatMessages={chatMessages} />
			<ChatInput 
				chatMessages={chatMessages}
				setChatMessages={setChatMessages}
				isLoading={isLoading} 
				setIsLoading={setIsLoading}
			/>
		</div>
	);
}

export default App
