import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { toast } from '@/hooks/use-toast';

export const MailContent: React.FC = () => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill in both subject and message.",
        variant: "destructive"
      });
      return;
    }

    setSending(true);
    
    // Simulate sending (no backend)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. Vrund will get back to you soon.",
    });
    
    setSubject('');
    setMessage('');
    setSending(false);
  };

  return (
    <div className="h-full bg-white text-black p-4 md:p-8 flex flex-col overflow-hidden text-left font-sans">
      <div className="flex items-center gap-4 border-b pb-4 mb-4 shrink-0">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-xl">
          <Mail size={22} />
        </div>
        <div>
          <h3 className="font-black text-sm md:text-base tracking-tight text-gray-800">Compose Mail</h3>
          <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-wider">
            To: {RESUME_DATA.contact?.email}
          </p>
        </div>
      </div>
      
      <input 
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full border-b border-gray-100 outline-none py-1 md:py-2 mb-4 text-sm font-bold placeholder-gray-300" 
        placeholder="Subject: Hiring Inquiry" 
      />
      
      <textarea 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full flex-1 border border-gray-100 rounded-2xl p-5 text-sm resize-none outline-none bg-gray-50/50 custom-scrollbar shadow-inner" 
        placeholder="Hi Vrund, I'm interested in your full-stack development skills..."
      />
      
      <button 
        onClick={handleSend}
        disabled={sending}
        className="mt-4 bg-blue-500 text-white px-10 py-2.5 rounded-full text-sm self-end hover:bg-blue-600 transition-all shadow-lg active:scale-95 font-black uppercase tracking-widest flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {sending ? 'Sending...' : (
          <>
            <Send size={14} /> Send Message
          </>
        )}
      </button>
    </div>
  );
};
