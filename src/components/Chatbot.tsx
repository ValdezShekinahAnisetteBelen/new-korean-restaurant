"use client"
import { useState, useEffect, useRef } from "react"
import { Send, Bot, User } from "lucide-react"

interface Message {
  id: number
  text: string
  isBot: boolean
  timestamp: Date
  options?: string[]
}

interface ChatbotData {
  question: string
  answer: string
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [currentStep, setCurrentStep] = useState('start')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Sample data - replace with your actual chatbotData
  const chatbotData: ChatbotData[] = [
    { question: "what are your business hours", answer: "We're open Monday-Sunday from 11AM to 10PM" },
    { question: "where are you located", answer: "We're located at 123 K-Town Street, Seoul District" },
    { question: "do you accept cod", answer: "Yes, we accept Cash on Delivery for orders above $20" },
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Initial welcome message
    const welcomeMessage: Message = {
      id: Date.now(),
      text: "👋 Hi! Welcome to OPPA Restaurant. How can I help you today?",
      isBot: true,
      timestamp: new Date(),
      options: chatbotData.map(item => item.question)
    }
    setMessages([welcomeMessage])
  }, [])

  const typeMessage = async (text: string, options?: string[]) => {
    setIsTyping(true)
    
    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newMessage: Message = {
      id: Date.now(),
      text,
      isBot: true,
      timestamp: new Date(),
      options
    }
    
    setMessages(prev => [...prev, newMessage])
    setIsTyping(false)
  }

  const handleOptionClick = async (option: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: option,
      isBot: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])

    // Find answer
    const foundData = chatbotData.find(item => 
      item.question.toLowerCase() === option.toLowerCase()
    )
    
    if (foundData) {
      await typeMessage(foundData.answer, ["Ask another question", "End chat"])
    } else if (option === "Ask another question") {
      await typeMessage("What else would you like to know?", chatbotData.map(item => item.question))
    } else if (option === "End chat") {
      await typeMessage("Thank you for visiting OPPA Restaurant! Have a great day! 👋")
    } else {
      await typeMessage("🤔 Sorry, I couldn't find that information.", ["Ask another question", "End chat"])
    }
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <Bot size={24} />
        </div>
        <div>
          <h3 className="font-semibold">OPPA Assistant</h3>
          <p className="text-xs text-white/80">Online now</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div 
              className={`flex items-start gap-2 max-w-[80%] ${message.isBot ? '' : 'flex-row-reverse'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                ${message.isBot 
                  ? 'bg-gradient-to-r from-red-500 to-orange-500' 
                  : 'bg-gray-400'
                }`}>
                {message.isBot ? (
                  <Bot size={16} className="text-white" />
                ) : (
                  <User size={16} className="text-white" />
                )}
              </div>

              {/* Bubble + options */}
              <div>
                <div className={`p-3 rounded-lg ${
                  message.isBot 
                    ? 'bg-gray-100 text-gray-800' 
                    : 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
                }`}>
                  <p className="text-sm">{message.text}</p>
                </div>
                
                {/* Options */}
                {message.isBot && message.options && (
                  <div className="mt-2 space-y-2">
                    {message.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleOptionClick(option)}
                        className="block w-full text-left p-2 text-sm border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Footer */}
      <div className="border-t p-3 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">Powered by OPPA Restaurant</p>
      </div>
    </div>
  )
}
