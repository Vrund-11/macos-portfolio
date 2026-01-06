import React, { useState } from 'react';
import { RESUME_DATA } from '@/data/resume';
import { toast } from '@/hooks/use-toast';
import { ArrowUp } from 'lucide-react';

interface MailContentProps {
  onClose?: () => void;
}

export const MailContent: React.FC<MailContentProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '', // Email or Phone
    subject: '',
    description: ''
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSend = async () => {
    const { name, contact, subject, description } = formData;
    
    if (!name.trim() || !contact.trim() || !subject.trim() || !description.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields including name and contact info.",
        variant: "destructive"
      });
      return;
    }

    setSending(true);

    try {
      const response = await fetch('https://portfolio-zgam.onrender.com/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to send message');

      toast({
        title: "Sent Successfully",
        description: "Message saved to database.",
      });

      // Clear form and close if possible
      setFormData({
        name: '',
        contact: '',
        subject: '',
        description: ''
      });
      
      if (onClose) onClose();

    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Could not connect to backend server. Ensure the server is running.",
        variant: "destructive"
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="h-full bg-white flex flex-col font-sans sm:rounded-none md:rounded-lg overflow-hidden">
      {/* iOS Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-[#F9F9F9] backdrop-blur-xl sticky top-0 z-10 shrink-0">
        <button 
          className="text-[#007AFF] text-[17px] hover:opacity-70 transition-opacity font-normal"
          onClick={() => {
              if (onClose) {
                onClose();
              } else {
                setFormData({ name: '', contact: '', subject: '', description: '' });
                toast({ title: "Draft Discarded" });
              }
          }}
        >
          Cancel
        </button>
        <h3 className="font-semibold text-[17px] text-black">New Message</h3>
        <button 
          onClick={handleSend}
          disabled={sending || !formData.subject || !formData.description}
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
            sending || !formData.subject ? 'bg-gray-300' : 'bg-[#007AFF]'
          }`}
        >
            <ArrowUp size={18} className="text-white font-bold" strokeWidth={3} />
        </button>
      </div>

      {/* Form Fields */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="flex flex-col pl-4">
            
            {/* To Field (Static) */}
            <div className="flex items-center py-3 border-b border-gray-200 pr-4">
                <span className="text-[#8E8E93] text-[15px] mr-3 min-w-[60px]">To:</span>
                <span className="flex items-center bg-[#E8E8E8] px-2 py-0.5 rounded text-[15px] text-black">
                    Vrund <span className="hidden sm:inline ml-1 text-gray-500">&lt;{RESUME_DATA.contact?.email}&gt;</span>
                </span>
            </div>

            {/* Name Field */}
            <div className="flex items-center py-3 border-b border-gray-200 pr-4">
                <span className="text-[#8E8E93] text-[15px] mr-3 min-w-[60px]">Name:</span>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="flex-1 outline-none text-[15px] placeholder-gray-300 text-black bg-transparent"
                    placeholder="Your Name"
                />
            </div>

             {/* Phone/Email Field */}
             <div className="flex items-center py-3 border-b border-gray-200 pr-4">
                <span className="text-[#8E8E93] text-[15px] mr-3 min-w-[60px]">From:</span>
                <input
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className="flex-1 outline-none text-[15px] placeholder-gray-300 text-black bg-transparent"
                    placeholder="Email or Phone Number"
                />
            </div>

            {/* Subject Field */}
            <div className="flex items-center py-3 border-b border-gray-200 pr-4">
                <span className="text-[#8E8E93] text-[15px] mr-3 min-w-[60px]">Subject:</span>
                <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="flex-1 outline-none text-[15px] font-medium text-black bg-transparent"
                    placeholder="Topic"
                />
            </div>

            {/* Message Body */}
            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full h-full min-h-[300px] pt-4 pr-4 pb-10 outline-none text-[17px] leading-relaxed resize-none text-black bg-transparent font-normal"
            />
        </div>
      </div>
    </div>
  );
};
