"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_ACTIONS = [
  { label: "Our services", value: "What services do you offer?" },
  { label: "Calculate ROI", value: "How does the ROI calculator work?" },
  { label: "Book a consultation", value: "How do I schedule a consultation?" },
  { label: "Industry solutions", value: "What industries do you serve?" },
];

function generateResponse(input: string): string {
  const q = input.toLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon)\b/.test(q)) {
    return "Hi there! I'm the MAB AI assistant. I can help you explore our services, learn about AI automation for your industry, or get started with a consultation. What can I help you with?";
  }

  if (q.includes("service") || q.includes("what do you do") || q.includes("what do you offer")) {
    return "MAB AI Strategies offers four core services:\n\n1. **Custom AI Agent Development** — Tailored AI agents built for your specific workflows\n2. **Process Automation Systems** — End-to-end workflow optimization with Make.com, Zapier, and custom solutions\n3. **AI Strategy Consulting** — Comprehensive roadmap and implementation planning\n4. **Sales Operations Transformation** — AI-powered sales tools, quoting automation, and CRM integration\n\nWould you like to learn more about any of these?";
  }

  if (q.includes("roi") || q.includes("calculator") || q.includes("savings") || q.includes("cost")) {
    return "Our ROI Calculator helps you estimate potential savings in under 5 minutes. It calculates:\n\n• Annual cost savings (typical: 40–70% reduction)\n• Implementation costs\n• Payback period (often 3–8 months)\n• 3-year and 5-year value projections\n\nClients typically see $200K–$2M+ in annual savings. [Try the calculator →](/calculator)";
  }

  if (q.includes("consultation") || q.includes("schedule") || q.includes("meeting") || q.includes("call") || q.includes("book")) {
    return "Mark offers free 30-minute discovery consultations. During the call, you'll:\n\n• Discuss your specific operational challenges\n• Explore the highest-ROI automation opportunities\n• Get a preliminary scope and timeline\n\nNo commitment required — just an honest conversation about what's possible. [Schedule a call →](/contact)";
  }

  if (q.includes("price") || q.includes("pricing") || q.includes("how much") || q.includes("cost")) {
    return "Our pricing is project-based and depends on scope:\n\n• **AI Strategy Consulting**: Starting at $10,000\n• **Process Automation**: Starting at $25,000\n• **Custom AI Agents**: $25K–$75K+ depending on complexity\n• **Sales Ops Transformation**: Custom pricing\n\nMost clients see full ROI within 6–9 months. [Use the ROI Calculator](/calculator) for a personalized estimate, or [contact us](/contact) for a custom quote.";
  }

  if (q.includes("industry") || q.includes("industries") || q.includes("sector") || q.includes("what industries")) {
    return "We serve organizations across 10+ industries:\n\n• **Healthcare** — Patient communication, EHR automation, claims processing\n• **Financial Services** — Loan processing, compliance automation, fraud detection\n• **Manufacturing** — Predictive maintenance, document processing, supply chain\n• **Retail** — Inventory optimization, customer service, demand forecasting\n• **Telecom** — Quote automation, customer onboarding, support\n• **Professional Services** — Contract review, billing, client management\n• **Logistics** — Route optimization, dispatch automation, tracking\n• **Education, Real Estate, Technology**, and more\n\nWhich industry are you in?";
  }

  if (q.includes("healthcare") || q.includes("hipaa") || q.includes("patient") || q.includes("medical") || q.includes("hospital") || q.includes("clinic")) {
    return "Healthcare is a specialty area for us. Our solutions are fully HIPAA-compliant and include:\n\n• **Patient communication automation** — Reduce no-shows by 40%+\n• **Clinical documentation assistance** — Cut documentation time by 60%\n• **Insurance verification & prior auth** — Automate the most time-consuming admin tasks\n• **Appointment scheduling optimization** — AI-powered scheduling and follow-up\n\nA recent client (Regional Healthcare Network) recovered $320K/year by reducing no-shows alone. Want to discuss your specific challenges?";
  }

  if (q.includes("telecom") || q.includes("telecommunications") || q.includes("carrier")) {
    return "Mark spent years as a top-ranked Verizon Business Director, so telecom is in our DNA!\n\nCommon telecom solutions:\n• **Quote-to-cash automation** — One client went from 3–5 day quotes to 4 hours\n• **Customer onboarding** — Reduce onboarding time by 70%\n• **Sales enablement tools** — AI-powered proposal generation\n• **Customer support automation** — Deflect 40%+ of tier-1 support tickets\n\n[See the TelecomX case study →](/case-studies)";
  }

  if (q.includes("manufacturing") || q.includes("factory") || q.includes("production")) {
    return "Manufacturing automation is one of our strongest areas:\n\n• **Document automation** — Invoice processing, PO matching, vendor communication\n• **Predictive maintenance** — Reduce unplanned downtime by 30–50%\n• **Quality control** — AI-powered defect detection and reporting\n• **Supply chain optimization** — Automated procurement and vendor management\n\nOne manufacturing client saved 280 hours/week and $450K/year with document automation alone. [Read the case study →](/case-studies)";
  }

  if (q.includes("finance") || q.includes("bank") || q.includes("insurance") || q.includes("lending") || q.includes("loan")) {
    return "Financial services automation requires precision and compliance — our specialty:\n\n• **Loan processing automation** — Reduce processing time by 75%\n• **Compliance automation** — Automated regulatory reporting and audit trails\n• **Fraud detection** — Real-time AI-powered transaction monitoring\n• **Customer onboarding** — KYC/AML automation\n\nOne banking client increased loan volume by 55% after automating document verification. [Learn more →](/case-studies)";
  }

  if (q.includes("retail") || q.includes("ecommerce") || q.includes("e-commerce") || q.includes("store") || q.includes("inventory")) {
    return "Retail and e-commerce automation solutions:\n\n• **Demand forecasting** — AI-powered inventory optimization (94% forecast accuracy)\n• **Customer service automation** — Handle routine inquiries automatically\n• **Pricing optimization** — Dynamic pricing based on demand and competition\n• **Returns processing** — Automated returns management workflows\n\nOne retail client reduced stockouts by 30% and recovered $800K in lost sales annually. Want to explore what's possible for your business?";
  }

  if (q.includes("gem") || q.includes("library") || q.includes("tool") || q.includes("agent")) {
    return "The GEM Library is our collection of 55+ pre-built AI tools and automation solutions:\n\n• **Multi-Agent Systems** — Orchestrated AI workflows for complex processes\n• **Industry-specific solutions** — Pre-built for healthcare, finance, manufacturing, and more\n• **Sales & CRM tools** — Lead scoring, proposal automation, follow-up sequences\n• **Analytics dashboards** — AI-powered business intelligence\n\nMany GEM tools can be deployed in 2–4 weeks. [Explore the library →](/tools)";
  }

  if (q.includes("assessment") || q.includes("readiness") || q.includes("maturity") || q.includes("score")) {
    return "Our AI Automation Maturity Assessment evaluates your organization across 12 dimensions:\n\n• Current automation level\n• Data infrastructure\n• Process documentation\n• Team readiness\n• Budget alignment\n\nYou'll receive a 0–100 score, your maturity level, and personalized recommendations — all in about 5 minutes. [Take the assessment →](/assessment)";
  }

  if (q.includes("newsletter") || q.includes("mindsphere") || q.includes("subscribe") || q.includes("email")) {
    return "The MAB Mindsphere is our weekly newsletter for business leaders navigating AI adoption:\n\n• **AI industry trends** — What's actually moving the needle\n• **Automation strategies** — Tactics you can implement this week\n• **ROI case studies** — Real numbers from real implementations\n• **GEM Library spotlights** — Deep dives on specific tools\n\nFree to subscribe, unsubscribe anytime. [Subscribe →](/mindsphere)";
  }

  if (q.includes("case study") || q.includes("example") || q.includes("results") || q.includes("client")) {
    return "Here are some recent client results:\n\n• **Manufacturing**: 280 hours/week saved, $450K/year — document automation\n• **Healthcare**: 40% no-show reduction, $320K/year recovered\n• **Telecom**: Quote time 3–5 days → 4 hours, $2.1M revenue impact\n• **Legal**: 90% faster contract review, 800 billable hours recovered/quarter\n• **Retail**: 30% stockout reduction, $800K lost sales recovered\n\n[View all case studies →](/case-studies)";
  }

  if (q.includes("timeline") || q.includes("how long") || q.includes("fast") || q.includes("quick")) {
    return "Implementation timelines vary by project:\n\n• **Quick wins** (Make.com automations): 2–4 weeks\n• **GEM Library tools**: 2–6 weeks\n• **Custom AI agents**: 6–12 weeks\n• **Full transformation programs**: 3–6 months\n\nMost clients start seeing ROI within the first 90 days. We prioritize quick wins to demonstrate value before scaling. What's your timeline?";
  }

  if (q.includes("mark") || q.includes("founder") || q.includes("who are you") || q.includes("about you") || q.includes("team")) {
    return "Mark Bockrath founded MAB AI Strategies after a career as the #2 nationally ranked Verizon Business Director (managing $12M+ in annual revenue). \n\nHe's self-taught in AI development and has built 40+ custom agents, 20+ web apps, and 30+ automation tools. He combines rare business acumen with hands-on technical skills.\n\nWhen you work with MAB, you work directly with Mark — no account managers, no junior developers. [Learn more about Mark →](/about)";
  }

  return "Great question! For the most accurate answer:\n\n1. [Browse our services →](/services)\n2. [Explore case studies →](/case-studies) for specific results\n3. [Schedule a free consultation →](/contact) to discuss your situation\n4. [Try the ROI Calculator →](/calculator) for savings estimates\n\nOr ask me about a specific industry, service, or challenge — I'm happy to help!";
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm the MAB AI assistant. I can help you explore how AI automation can transform your operations. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setShowQuickActions(false);
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(text);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      const withLinks = line.replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" class="text-secondary underline hover:text-secondary/80" onclick="this.closest(\'.chatbot-window\').dispatchEvent(new CustomEvent(\'close\'))">$1</a>'
      );
      const withBold = withLinks.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      return line ? (
        <p key={i} className="mb-1" dangerouslySetInnerHTML={{ __html: withBold }} />
      ) : (
        <br key={i} />
      );
    });
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform"
          aria-label="Open AI assistant"
        >
          <svg className="w-7 h-7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-white animate-pulse" />
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] shadow-2xl rounded-xl overflow-hidden border border-gray-200 bg-white flex flex-col" style={{ height: "540px" }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 001.591 2.25l4.409 1.286M14.25 3.104c.251.023.501.05.75.082M12 12.75a3 3 0 110-6 3 3 0 010 6z" />
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">MAB AI Assistant</div>
                <div className="text-white/80 text-xs">Powered by AI • Always available</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-1.5 transition-colors"
              aria-label="Close"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                    msg.role === "user"
                      ? "bg-secondary text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm"
                  }`}
                >
                  <div className="leading-relaxed">{renderContent(msg.content)}</div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1.5">
                    {[0, 150, 300].map((delay) => (
                      <div key={delay} className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {showQuickActions && (
            <div className="px-4 py-3 bg-white border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => sendMessage(action.value)}
                    className="text-xs bg-gray-100 hover:bg-secondary/10 hover:text-secondary px-3 py-1.5 rounded-full transition-colors"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t bg-white flex-shrink-0">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about our services..."
                className="flex-1 text-sm"
              />
              <Button
                onClick={() => sendMessage(input)}
                size="icon"
                variant="gradient"
                disabled={!input.trim()}
                className="flex-shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-1.5 text-center">
              For immediate help, <a href="/contact" className="text-secondary hover:underline">contact us directly</a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
