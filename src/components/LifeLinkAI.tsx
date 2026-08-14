import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/StoreContext';
import { Sparkles, X, Send, Bot } from 'lucide-react';


interface Message {
  role: 'user' | 'ai';
  text: string;
}

const quickQuestions = [
  'Where is my next appointment?',
  'What is my next step?',
  'How can I get help?',
  'What is my queue position?',
  'Where is Radiology?',
  'Show my hospital journey',
  'What documents should I bring?',
];

export function LifeLinkAI() {
  const { state } = useStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hi! I'm LIFELINK AI, your hospital navigation assistant. Ask me about your appointments, tests, queue, or how to get help." },
  ]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const generateResponse = (q: string): string => {
    const lower = q.toLowerCase();

    if (lower.includes('diagnos') || lower.includes('disease') || lower.includes('symptom') || lower.includes('treatment') || lower.includes('medicine') || lower.includes('prescribe')) {
      return "I can help you navigate your hospital visit and find the right service, but I can't diagnose medical conditions or prescribe treatment. Please consult a qualified healthcare professional for medical advice.";
    }

    if (lower.includes('appointment') || lower.includes('doctor') || lower.includes('next appointment')) {
      const appt = state.appointments[0];
      if (appt) return `Your next appointment is with ${appt.doctorName} in ${appt.specialty} at ${appt.room || 'TBD'} on ${appt.date} at ${appt.time}.`;
      return "You don't have any appointments scheduled yet. You can book one from the Home screen.";
    }

    if (lower.includes('next step') || lower.includes('what should i do') || lower.includes('what do i do')) {
      const active = state.journey.find((j) => j.status === 'active');
      if (active) return `Your next step is ${active.title} at ${active.location || active.detail} at ${active.time}. You can use Find My Way to get directions.`;
      const upcoming = state.journey.find((j) => j.status === 'upcoming');
      if (upcoming) return `Your next step is ${upcoming.title} at ${upcoming.location || upcoming.detail} at ${upcoming.time}.`;
      return "Your hospital journey is complete. No further steps are pending.";
    }

    if (lower.includes('help') || lower.includes('assistance') || lower.includes('navigator') || lower.includes('care navigator')) {
      return "You can book a Care Navigator through Get Help. They can assist with navigation, appointments, tests, scans, queues and elderly support. Tap the GET HELP button on your Home screen.";
    }

    if (lower.includes('queue') || lower.includes('wait') || lower.includes('position')) {
      const q = state.queue;
      return `Your current queue position is ${q.position} of ${q.total}, with an estimated wait of ${q.estimatedWait} minutes. The hospital is now serving number ${q.serving}.`;
    }

    if (lower.includes('radiology') || lower.includes('scan') || lower.includes('ct') || lower.includes('mri') || lower.includes('x-ray') || lower.includes('ultrasound')) {
      return "Radiology is on the 2nd floor. From the main entrance, take the lift to the 2nd floor and follow the highlighted route. You can use Find My Way for step-by-step directions.";
    }

    if (lower.includes('laboratory') || lower.includes('lab') || lower.includes('blood test')) {
      return "The Laboratory is on the 1st floor. From the main entrance, take the corridor to the 1st floor. Use Find My Way for directions.";
    }

    if (lower.includes('pharmacy') || lower.includes('medicine') || lower.includes('prescription')) {
      return "The Pharmacy is on the Ground Floor, about 40 meters from the main entrance. Your prescription will be ready for pickup there.";
    }

    if (lower.includes('cardiology') || lower.includes('heart') || lower.includes('ecg')) {
      return "Cardiology is on the 2nd Floor, about 120 meters from the main entrance. Take the lift to the 2nd floor.";
    }

    if (lower.includes('journey') || lower.includes('timeline') || lower.includes('progress')) {
      const done = state.journey.filter((j) => j.status === 'done').length;
      const total = state.journey.length;
      const active = state.journey.find((j) => j.status === 'active');
      let resp = `You have completed ${done} of ${total} steps in your hospital journey. `;
      if (active) resp += `Currently: ${active.title} at ${active.location || active.detail}. `;
      const upcoming = state.journey.filter((j) => j.status === 'upcoming');
      if (upcoming.length > 0) resp += `Upcoming: ${upcoming.map((u) => u.title).join(', ')}.`;
      return resp;
    }

    if (lower.includes('document') || lower.includes('bring') || lower.includes('report') || lower.includes('file')) {
      return "For appointments, bring your previous reports and ID. For tests like CT Scan or MRI, bring your doctor's prescription. For blood tests, remember to fast for 8 hours. Check the Tests & Scans section for specific preparation instructions.";
    }

    if (lower.includes('emergency')) {
      return "LifeLinkPlus does not replace emergency services. For medical emergencies, please contact hospital emergency staff immediately or go to the Emergency Department on the Ground Floor.";
    }

    if (lower.includes('insurance') || lower.includes('coverage') || lower.includes('policy')) {
      return "Your insurance information is available in your Profile. The Care Navigator portal handles insurance verification and document collection.";
    }

    if (lower.includes('family')) {
      return "You can book appointments and tests for your family members through the 'Book for Family' feature on your Home screen.";
    }

    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      return `Hello ${state.patientName}! I'm here to help you navigate your hospital visit. Ask me about your appointments, tests, queue position, or how to get assistance.`;
    }

    return "I can help you with hospital navigation, appointments, tests, scans, queue status, Care Navigator assistance, and your patient journey. Try asking 'What is my next step?' or 'Where is Radiology?'";
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const resp = generateResponse(text);
      setTyping(false);
      setMessages((m) => [...m, { role: 'ai', text: resp }]);
    }, 800 + Math.random() * 600);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-lg shadow-teal-500/30 transition-all hover:scale-110 ${open ? 'opacity-0 pointer-events-none' : 'animate-fade-in'}`}
        aria-label="Open LIFELINK AI"
      >
        <Sparkles className="h-6 w-6" />
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-500" />
        </span>
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] flex flex-col rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-teal-500 to-blue-600 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm leading-tight">LIFELINK AI</p>
                <p className="text-[10px] text-white/70">Hospital navigation assistant</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/20 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'ai' && (
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-blue-600 text-white shrink-0 mr-2">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm ${m.role === 'user' ? 'bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-br-md' : 'bg-white text-slate-700 ring-1 ring-slate-100 rounded-bl-md'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-blue-600 text-white shrink-0 mr-2">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-100 rounded-bl-md">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-2 w-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-2 w-2 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick questions */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex gap-2 overflow-x-auto no-scrollbar bg-slate-50">
              {quickQuestions.map((q) => (
                <button key={q} onClick={() => sendMessage(q)} className="shrink-0 rounded-full bg-white ring-1 ring-teal-200 px-3 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 transition-all">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-3 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(input); }}
              placeholder="Ask me anything..."
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all"
            />
            <button onClick={() => sendMessage(input)} disabled={!input.trim()} className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white disabled:opacity-40 hover:scale-105 transition-all">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
