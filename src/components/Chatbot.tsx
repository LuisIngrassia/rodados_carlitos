import { useState, useRef, useLayoutEffect, type FormEvent } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { ScrollArea } from './ui/scroll-area'
import { FaRobot } from "react-icons/fa";


const MessageCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
)

const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
)

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        '¡Hola! Soy tu asistente virtual de RodadosCarlitos. Estoy aquí para ayudarte a encontrar el auto perfecto. ¿En qué puedo ayudarte hoy?\n\n• Buscar autos por marca, modelo o precio\n• Agendar una cita para ver un vehículo\n• Responder cualquier pregunta sobre nuestros autos',
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const API_URL = (import.meta as any).env?.VITE_CHAT_API || 'https://n8n.18-233-39-96.sslip.io/webhook/76b1798f-676c-4b6a-acde-d06f76751459'
  // Generate or retrieve a persistent NUMERIC session ID for the chat
  const [sessionId] = useState<number>(() => {
    try {
      const key = 'rc_chat_session_id_num'
      const existing = localStorage.getItem(key)
      if (existing) return Number(existing)
      // Create a safe numeric session id
      const generated = Date.now() * 1000 + Math.floor(Math.random() * 1000)
      localStorage.setItem(key, String(generated))
      return generated
    } catch {
      // Fallback when localStorage is not available
      return Date.now() * 1000 + Math.floor(Math.random() * 1000)
    }
  })

  // Auto-scroll to the latest message
  const endRef = useRef<HTMLDivElement | null>(null)
  const scrollAreaRef = useRef<HTMLDivElement | null>(null)
  const scrollToBottom = () => {
    // Try ScrollArea viewport first (shadcn/radix uses an inner viewport element)
    const viewport = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]') as HTMLDivElement | null
    if (viewport) {
      // Force scroll to bottom reliably
      const doScroll = () => {
        viewport.scrollTop = viewport.scrollHeight
        // Fallback smooth scroll
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'auto' })
      }
      doScroll()
      // Try again on next frame and shortly after to catch late layout
      requestAnimationFrame(doScroll)
      setTimeout(doScroll, 50)
      return
    }
    // Fallback to anchor scroll
    endRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' })
  }
  useLayoutEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  // Ensure scroll to bottom when opening the chat
  useLayoutEffect(() => {
    if (isOpen) {
      // Wait for the panel to render before scrolling
      const id = setTimeout(() => {
        scrollToBottom()
      }, 0)
      return () => clearTimeout(id)
    }
  }, [isOpen])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() && !isLoading) {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: inputValue,
      }

      setMessages((prev) => [...prev, userMessage])
      setInputValue('')
      setIsLoading(true)
      setError(null)

      ;(async () => {
        try {
          const res = await fetch(API_URL as string, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: userMessage.content, sessionId }),
          })

          if (!res.ok) {
            throw new Error(`Error ${res.status}: ${res.statusText}`)
          }

          // Try to parse JSON, fallback to text
          let replyText = ''
          const contentType = res.headers.get('content-type') || ''
          if (contentType.includes('application/json')) {
            const data = await res.json()
            replyText = data.output ?? data.reply ?? data.message ?? JSON.stringify(data)
          } else {
            replyText = await res.text()
          }

          const botResponse: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: replyText || 'Sin respuesta del servidor.',
          }
          setMessages((prev) => [...prev, botResponse])
        } catch (err: any) {
          const msg = err?.message || 'Error al conectar con el servidor.'
          setError(msg)
          const botResponse: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: `Ocurrió un error: ${msg}`,
          }
          setMessages((prev) => [...prev, botResponse])
        } finally {
          setIsLoading(false)
        }
      })()
    }
  }

  // Preguntas rápidas (opcional): si no se desea, podemos eliminarlas completamente
  const quickQuestions: string[] = []
  const handleQuickQuestion = (_question: string) => {}

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 bg-purple-600 hover:bg-purple-700"
          size="icon"
          aria-label="Abrir chat"
        >
          <MessageCircleIcon />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-xl z-50 flex flex-col">
          <CardHeader className="bg-slate-800 text-white rounded-t-lg">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaRobot />
                <span>Pepe Ruedas</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-slate-700"
                aria-label="Cerrar chat"
              >
                <XIcon />
              </Button>
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0 min-h-0">
            <div ref={scrollAreaRef} className="flex-1 min-h-0">
              <ScrollArea className="h-full">
                <div className="space-y-4 p-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <FaRobot />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.role === 'user' ? 'bg-purple-600 text-white ml-auto' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {message.role === 'assistant' ? (
                        <div className="prose prose-sm prose-headings:mt-0 prose-p:my-2 prose-strong:font-semibold prose-ul:my-2 max-w-none">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                      )}
                    </div>

                    {message.role === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <UserIcon />
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <FaRobot />
                    </div>
                    <div className="bg-gray-100 text-gray-800 rounded-lg p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                )}
                {/* Anchor element to auto-scroll into view */}
                <div ref={endRef} />
                </div>
              </ScrollArea>
            </div>

            {messages.length <= 1 && quickQuestions.length > 0 && (
              <div className="p-4 border-t">
                <div className="text-xs text-gray-500 mb-2">Preguntas frecuentes:</div>
                <div className="grid grid-cols-1 gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs h-auto py-2 px-3 text-left justify-start bg-transparent hover:bg-gray-50"
                      onClick={() => handleQuickQuestion(question)}
                      disabled={isLoading}
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 border-t">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  disabled={isLoading}
                  className="flex-1"
                />
                <Button type="submit" size="sm" disabled={isLoading || !inputValue.trim()} className="bg-purple-600 hover:bg-purple-700">
                  <SendIcon />
                </Button>
              </form>
              {error && (
                <div className="mt-2 text-xs text-red-600">{error}</div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
