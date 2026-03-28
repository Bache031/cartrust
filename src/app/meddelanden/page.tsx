"use client";

import { useState, useEffect, useRef } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { useAuth } from "@/components/AuthProvider";

interface Message {
  id: number;
  from: "me" | "other";
  text: string;
  time: string;
}

interface Conversation {
  id: number;
  name: string;
  role: "Verkstad" | "Kund";
  lastMsg: string;
  lastTime: string;
  unread: number;
  messages: Message[];
}

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "Nordic Bil & Motor",
    role: "Verkstad",
    lastMsg: "Vi kan ta emot bilen imorgon kl 08:00",
    lastTime: "14:32",
    unread: 1,
    messages: [
      { id: 1, from: "me", text: "Hej! Jag har problem med bromsarna på min Volvo V60 2019. Bromsljuset lyser och det låter konstigt vid inbromsning.", time: "09:15" },
      { id: 2, from: "other", text: "Hej! Det låter som att bromsbeläggen kan vara slitna. Vi kan göra en diagnostik och byte vid behov. Kostnad ca 3 200 kr inklusive delar.", time: "09:42" },
      { id: 3, from: "me", text: "Okej, det låter bra. Kan ni ta emot bilen denna vecka?", time: "10:05" },
      { id: 4, from: "other", text: "Vi kan ta emot bilen imorgon kl 08:00", time: "14:32" },
    ],
  },
  {
    id: 2,
    name: "Mekonomen Kungsholmen",
    role: "Verkstad",
    lastMsg: "Offerten gäller i 7 dagar",
    lastTime: "Igår",
    unread: 0,
    messages: [
      { id: 1, from: "me", text: "Hej, jag behöver byta olja på min BMW 320d 2020. Vad kostar det?", time: "Mån 11:20" },
      { id: 2, from: "other", text: "Hej! Oljebyte med filter för BMW 320d kostar 1 890 kr hos oss. Det inkluderar Castrol 5W-30 helsyntetisk olja och originalfilter.", time: "Mån 13:05" },
      { id: 3, from: "me", text: "Tack! Ingår det någon kontroll också?", time: "Mån 13:30" },
      { id: 4, from: "other", text: "Ja, vi gör alltid en 15-punktskontroll vid oljebyte utan extra kostnad. Vi kollar bland annat bromsar, däck, vätskor och belysning.", time: "Mån 14:12" },
      { id: 5, from: "other", text: "Offerten gäller i 7 dagar", time: "Igår" },
    ],
  },
  {
    id: 3,
    name: "Johan E.",
    role: "Kund",
    lastMsg: "Tack, jag bokar!",
    lastTime: "Igår",
    unread: 2,
    messages: [
      { id: 1, from: "other", text: "Hej! Jag såg att ni erbjuder däckbyte. Har ni tid denna vecka?", time: "Tis 08:45" },
      { id: 2, from: "me", text: "Hej Johan! Ja, vi har lediga tider på torsdag och fredag. Däckbyte kostar 495 kr för alla fyra hjulen. Vill du boka?", time: "Tis 09:10" },
      { id: 3, from: "other", text: "Fredag passar bra! Har ni förvaring också?", time: "Tis 09:22" },
      { id: 4, from: "me", text: "Absolut, däckhotell kostar 495 kr per säsong. Ska jag lägga till det?", time: "Tis 09:35" },
      { id: 5, from: "other", text: "Tack, jag bokar!", time: "Igår" },
    ],
  },
];

function formatNow() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export default function MeddelandenPage() {
  const { profile, loading: authLoading } = useAuth();
  const loggedIn = !!profile;
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedId, conversations]);

  const selected = conversations.find((c) => c.id === selectedId) ?? null;

  function selectConversation(id: number) {
    setSelectedId(id);
    setMobileShowThread(true);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !selectedId) return;
    const newMsg: Message = {
      id: Date.now(),
      from: "me",
      text: input.trim(),
      time: formatNow(),
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === selectedId
          ? { ...c, messages: [...c.messages, newMsg], lastMsg: newMsg.text, lastTime: newMsg.time }
          : c
      )
    );
    setInput("");
  }

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-white">
        <header className="bg-white border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-foreground" />
            </a>
          </div>
        </header>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <svg className="mx-auto mb-4" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            <h2 className="text-lg font-semibold text-foreground mb-2">Logga in för att se meddelanden</h2>
            <p className="text-sm text-muted mb-4">Du behöver vara inloggad för att använda meddelanden.</p>
            <a href="/logga-in" className="inline-block bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-md hover:opacity-90 transition-opacity">Logga in</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-white border-b border-gray-100 shrink-0">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/mina-sidor" className="text-xs text-muted hover:text-foreground transition-colors">Mina sidor</a>
        </div>
      </header>

      <div className="flex-1 flex max-w-6xl mx-auto w-full">
        {/* Sidebar — conversations list */}
        <div className={`w-full md:w-1/3 border-r border-gray-100 flex flex-col ${mobileShowThread ? "hidden md:flex" : "flex"}`}>
          <div className="px-5 py-4 border-b border-gray-100">
            <h1 className="text-lg font-bold text-foreground">Meddelanden</h1>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => selectConversation(c.id)}
                className={`w-full text-left px-5 py-3.5 border-b border-gray-50 hover:bg-gray-50 transition-colors ${selectedId === c.id ? "bg-blue-50/50" : ""}`}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-sm font-medium text-foreground truncate pr-2">{c.name}</span>
                  <span className="text-[11px] text-muted shrink-0">{c.lastTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted truncate pr-2">{c.lastMsg}</span>
                  {c.unread > 0 && (
                    <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">{c.unread}</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Thread panel */}
        <div className={`w-full md:w-2/3 flex flex-col ${mobileShowThread ? "flex" : "hidden md:flex"}`}>
          {selected ? (
            <>
              {/* Thread header */}
              <div className="px-5 py-3.5 border-b border-gray-100 flex items-center gap-3 shrink-0">
                <button
                  onClick={() => setMobileShowThread(false)}
                  className="md:hidden text-muted hover:text-foreground transition-colors"
                  aria-label="Tillbaka"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <div>
                  <span className="text-sm font-semibold text-foreground">{selected.name}</span>
                  <span className={`ml-2 text-[10px] font-medium px-2 py-0.5 rounded-full ${selected.role === "Verkstad" ? "bg-blue-100 text-primary" : "bg-green-100 text-accent"}`}>
                    {selected.role}
                  </span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                {selected.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[75%] px-3.5 py-2.5 rounded-xl ${msg.from === "me" ? "bg-primary text-white rounded-br-sm" : "bg-gray-100 text-foreground rounded-bl-sm"}`}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <p className={`text-[10px] mt-1 ${msg.from === "me" ? "text-white/60" : "text-muted"}`}>{msg.time}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSend} className="px-5 py-3 border-t border-gray-100 flex gap-2 shrink-0">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Skriv ett meddelande..."
                  className="flex-1 text-sm border border-gray-200 rounded-md px-3 py-2.5 outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-md hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Skicka
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <svg className="mx-auto mb-3" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                <p className="text-sm text-muted">Välj en konversation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
