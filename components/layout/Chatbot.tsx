"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm the MAB AI assistant. I can help you learn about our services, answer questions, or schedule a consultation. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { label: "Learn about services", value: "Tell me about your services" },
    { label: "Calculate ROI", value: "I want to calculate ROI" },
    { label: "Schedule consultation", value: "Schedule a consultation" },
    { label: "View pricing", value: "What are your prices?" },
  ];

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response (In production, this would call your AI backend)
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: Message = { role: "assistant", content: response };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const generateResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    // Simple keyword-based responses (In production, use a real AI)
    if (lowerInput.includes("service") || lowerInput.includes("what do you")) {
      return "We offer three main services:\n\n1. **Custom AI Agent Development** - Tailored AI agents for your workflows\n2. **Process Automation Systems** - End-to-end workflow optimization\n3. **AI Strategy Consulting** - Comprehensive roadmap for AI adoption\n\nWould you like to learn more about any of these?";
    }

    if (lowerInput.includes("roi") || lowerInput.includes("calculate")) {
      return "Great! Our ROI Calculator helps you estimate the potential savings from AI automation. It typically takes 5 minutes and shows:\n\n• Annual savings projection\n• Implementation costs\n• Payback period\n• 3-year value\n\n[Try the ROI Calculator](/calculator) or I can help you get started right here.";
    }

    if (lowerInput.includes("consultation") || lowerInput.includes("schedule") || lowerInput.includes("meeting")) {
      return "I'd love to help you schedule a free consultation with Mark!\n\nDuring the 30-45 minute call, we'll:\n• Discuss your specific challenges\n• Explore potential AI solutions\n• Provide a custom proposal\n\n[Schedule a Call](/contact) or let me know your preferred time and I'll check availability.";
    }

    if (lowerInput.includes("price") || lowerInput.includes("cost") || lowerInput.includes("pricing")) {
      return "Our pricing varies based on your specific needs:\n\n• **AI Agent Development**: Custom pricing (typical range $25k-$75k)\n• **Process Automation**: Starting at $25,000\n• **AI Strategy Consulting**: Starting at $10,000\n\nFor an accurate estimate, I recommend using our [ROI Calculator](/calculator) or [scheduling a consultation](/contact).";
    }

    if (lowerInput.includes("healthcare") || lowerInput.includes("hipaa")) {
      return "We specialize in healthcare AI solutions with full HIPAA compliance!\n\nCommon use cases:\n• Patient communication automation\n• Appointment scheduling\n• Clinical documentation assistance\n• Insurance verification\n\nAll our healthcare solutions include data encryption, access controls, and audit logging. Want to learn more?";
    }

    if (lowerInput.includes("telecom")) {
      return "We have extensive telecom experience! Mark was the #2 nationally ranked Verizon Business Director.\n\nCommon telecom solutions:\n• Customer onboarding automation\n• Sales enablement tools\n• Network optimization\n• Customer support automation\n\nWould you like to see specific case studies?";
    }

    if (lowerInput.includes("hi") || lowerInput.includes("hello") || lowerInput.includes("hey")) {
      return "Hello! 👋 How can I help you today? I can answer questions about our AI automation services, help you calculate ROI, or schedule a consultation with Mark.";
    }

    // Default response
    return "That's a great question! For the most accurate answer, I'd recommend:\n\n1. [Exploring our services page](/services) for detailed information\n2. [Scheduling a free consultation](/contact) to discuss your specific needs\n3. [Using our ROI calculator](/calculator) to see potential savings\n\nOr feel free to ask me more specific questions about AI automation!";
  };

  const handleQuickAction = (action: string) => {
    setInput(action);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform"
          aria-label="Open chat"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          {/* Notification dot */}
          <div className="absolute top-0 right-0 w-4 h-4 bg-accent rounded-full border-2 border-white" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] shadow-2xl">
          <Card>
            <CardHeader className="bg-gradient-to-r from-secondary to-accent text-white rounded-t-xl">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">MAB AI Assistant</CardTitle>
                  <CardDescription className="text-white/90 text-xs">
                    Powered by AI • Typically replies instantly
                  </CardDescription>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                  aria-label="Close chat"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {/* Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        message.role === "user"
                          ? "bg-secondary text-white"
                          : "bg-white border border-gray-200"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              {messages.length <= 1 && (
                <div className="px-4 py-3 border-t bg-white">
                  <p className="text-xs text-gray-600 mb-2">Quick actions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickAction(action.value)}
                        className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-4 border-t bg-white rounded-b-xl">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    size="icon"
                    variant="gradient"
                    disabled={!input.trim()}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  This is a demo chatbot. For immediate assistance, <a href="/contact" className="text-secondary hover:underline">contact us directly</a>.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
