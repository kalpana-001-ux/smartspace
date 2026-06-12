import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Mic, Image, Send, ArrowRight, Languages, Sparkles, CheckCircle2, AlertTriangle, Play, HelpCircle } from 'lucide-react';

const AICompanion = ({ properties }) => {
  const [language, setLanguage] = useState('en'); // 'en' or 'hi'
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: "Hello! I am your SmartSpace AI Companion. I can help you find lifestyle-matched homes, check market valuations, translate listings, or analyze property photos. How can I help you today?",
      textHi: "नमस्ते! मैं आपका स्मार्टस्पेस एआई साथी हूँ। मैं जीवनशैली के अनुकूल घर खोजने, बाज़ार मूल्य की जाँच करने, अनुवाद करने, या संपत्ति की तस्वीरों का विश्लेषण करने में आपकी मदद कर सकता हूँ। आज मैं आपकी क्या सहायता कर सकता हूँ?",
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTimer, setRecordingTimer] = useState(0);
  const [activeAnalysis, setActiveAnalysis] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const messageEndRef = useRef(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Voice recording simulation
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTimer(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
  };

  // Mock property photos showing condition analysis
  const analysisPresets = [
    {
      id: 'photo-1',
      title: 'Kitchen Interior',
      url: 'kitchen_preview',
      flaws: [
        { type: 'wear', name: 'Cabinets condition', status: 'Excellent', cost: '₹0 (Renovated 2024)' },
        { type: 'fix', name: 'Sump-pump outlet', status: 'Minor leak detected', cost: '₹4,500 repair' }
      ],
      impact: '+4.5% to property value relative to sector baseline due to modern modular fittings.'
    },
    {
      id: 'photo-2',
      title: 'Living Room Walls',
      url: 'living_room_preview',
      flaws: [
        { type: 'flaw', name: 'Wall paint / plastering', status: 'Dampness / Seepage detected on North wall', cost: '₹18,000 waterproofing & plastering needed' },
        { type: 'wear', name: 'Wiring conduits', status: 'Standard check needed', cost: '₹2,500 standard audit' }
      ],
      impact: '-3.0% valuation penalty. Needs urgent waterproofing before sale agreement.'
    }
  ];

  // Presets for bilingual voice recording simulation
  const voicePresets = [
    {
      label: 'Hindi Query (साकेत फ्लैट)',
      text: "मुझे साकेत या वसंत विहार में २ करोड़ तक का फ्लैट चाहिए।",
      responseEn: "I found 2 matches in Vasant Vihar. The top choice is 'Vasant Vihar Manor' (5 BHK, but priced higher). For Saket, standard price ranges are ₹1.8 Cr to ₹2.5 Cr. Let's adjust spatial filters to match school quality first.",
      responseHi: "मुझे वसंत विहार में 1 मैच मिला है - 'वसंत विहार मैनर' (5 BHK, हालांकि बजट अधिक है)। साकेत के लिए, औसत कीमत ₹1.8 करोड़ से ₹2.5 करोड़ है। आइए पहले आपकी पसंद के अनुसार स्कूल रेटिंग फिल्टर को सेट करें।"
    },
    {
      label: 'English Query (Quiet Villa)',
      text: "Find a quiet 3 BHK villa with high walkability index under 5 Cr.",
      responseEn: "Analyzing spatial noise and walking indexes: 'The Green Oasis' in Gurugram fits perfectly (94% match, 15dB ambient noise, 85 walkability index, priced at ₹4.20 Cr). Title search and RERA are fully validated.",
      responseHi: "ध्वनि (शोर) और पैदल चलने की सुविधा के सूचकांकों का विश्लेषण: गुरुग्राम में 'द ग्रीन ओएसिस' बिल्कुल उपयुक्त है (94% मैच, 15dB परिवेश शोर, 85 वॉकबिलिटी इंडेक्स, कीमत ₹4.20 करोड़)। इसका टाइटल सर्च और रेरा (RERA) पूरी तरह से प्रमाणित है।"
    }
  ];

  const handleSendMessage = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    // User message
    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      time: 'Just now'
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      setIsTyping(false);
      let replyText = '';
      let replyHi = '';

      const query = textToSend.toLowerCase();

      if (query.includes('saket') || query.includes('साकेत') || query.includes('वसंत विहार') || query.includes('vasant vihar')) {
        replyText = "Vasant Vihar Manor is the leading premium choice (₹9.50 Cr, 95% match). For lower budgets, South Delhi apartments average around ₹2.5 Cr. Saket has excellent schools rating (8/10) and commute is under 20 mins.";
        replyHi = "वसंत विहार मैनर प्रमुख प्रीमियम विकल्प है (₹9.50 करोड़, 95% मैच)। कम बजट के लिए, दक्षिणी दिल्ली के फ्लैटों का औसत लगभग ₹2.5 करोड़ है। साकेत में उत्कृष्ट स्कूल रेटिंग (8/10) है और यात्रा का समय 20 मिनट से कम है।";
      } else if (query.includes('quiet') || query.includes('noise') || query.includes('शोर') || query.includes('शांत')) {
        replyText = "For maximum silence, 'The Green Oasis' (Gurugram) leads with only 15 dB noise index, followed closely by Vasant Vihar Manor (10 dB). Both have large green cover percentages.";
        replyHi = "अधिकतम शांति के लिए, गुरुग्राम का 'द ग्रीन ओएसिस' 15 dB शोर सूचकांक के साथ सबसे आगे है, इसके बाद वसंत विहार मैनर (10 dB) है। दोनों में हरियाली का प्रतिशत बहुत अधिक है।";
      } else if (query.includes('rera') || query.includes('legal') || query.includes('रेरा') || query.includes('कागजात')) {
        replyText = "All properties in SmartSpace are 100% verified. Essential documents include: Title Deed, RERA registration, NOC (No Objection Certificate) from fire and sewage departments, and Encumbrance Certificate.";
        replyHi = "स्मार्टस्पेस में सभी संपत्तियां 100% सत्यापित हैं। आवश्यक दस्तावेजों में शामिल हैं: टाइटल डीड, रेरा (RERA) पंजीकरण, अग्निशमन और सीवेज विभागों से एनओसी (NOC), और भार मुक्त प्रमाणपत्र (Encumbrance Certificate)।";
      } else {
        replyText = `I have received your query about "${textToSend}". I am cross-referencing our lifestyle databases for Delhi NCR. 'Aura Heights' (South Extension) is our trending choice today with +8.4% annual growth.`;
        replyHi = `मुझे "${textToSend}" के बारे में आपका प्रश्न मिल गया है। मैं दिल्ली एनसीआर के लिए हमारे जीवनशैली डेटाबेस को खंगाल रहा हूँ। 'ऑरा हाइट्स' (साउथ एक्सटेंशन) +8.4% वार्षिक वृद्धि के साथ आज का हमारा ट्रेंडिंग विकल्प है।`;
      }

      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        sender: 'assistant',
        text: replyText,
        textHi: replyHi,
        time: 'Just now'
      }]);
    }, 1200);
  };

  const simulateVoiceInput = (preset) => {
    setIsRecording(true);
    // Simulate recording for 2 seconds
    setTimeout(() => {
      setIsRecording(false);
      
      const newMsg = {
        id: Date.now(),
        sender: 'user',
        text: `[Voice Note] ${preset.text}`,
        time: 'Just now'
      };
      setMessages((prev) => [...prev, newMsg]);
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [...prev, {
          id: Date.now() + 1,
          sender: 'assistant',
          text: preset.responseEn,
          textHi: preset.responseHi,
          time: 'Just now'
        }]);
      }, 1000);
    }, 2000);
  };

  const selectPhotoAnalysis = (preset) => {
    setActiveAnalysis(preset);
    
    // Add a chat log of photo upload
    setMessages((prev) => [...prev, {
      id: Date.now(),
      sender: 'user',
      text: `[Uploaded Image] Requesting structural & wear analysis for: ${preset.title}`,
      time: 'Just now'
    }]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        sender: 'assistant',
        text: `Analysis complete for ${preset.title}. Condition assessment: ${preset.flaws[0].name} is rated ${preset.flaws[0].status}. Estimated impact: ${preset.impact}`,
        textHi: `${preset.title} का विश्लेषण पूरा हुआ। स्थिति मूल्यांकन: ${preset.flaws[0].name} को ${preset.flaws[0].status} आंका गया है। अनुमानित प्रभाव: ${preset.impact}`,
        time: 'Just now'
      }]);
    }, 1000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.25rem' }}>Bilingual AI Companion</h1>
          <p style={{ color: 'var(--text-muted)' }}>Conversational assistant supporting English/Hindi speech inputs and property condition photos.</p>
        </div>
        <button className="btn btn-secondary" onClick={toggleLanguage} style={{ border: '1px solid var(--accent-indigo)' }}>
          <Languages size={16} className="logo-dot" />
          Active: {language === 'en' ? 'English (En)' : 'हिंदी (Hi)'}
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Multimodal Inputs Console */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Voice Input Panel */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mic size={18} style={{ color: 'var(--accent-indigo)' }} />
              Simulated Voice Inputs
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
              Test speech-to-text recognition by playing one of the preset spoken commands:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {voicePresets.map((vp, idx) => (
                <button
                  key={idx}
                  onClick={() => simulateVoiceInput(vp)}
                  disabled={isRecording}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '0.6rem 0.8rem',
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'var(--transition-fast)'
                  }}
                  className="btn-secondary"
                >
                  <div>
                    <strong style={{ display: 'block', color: 'var(--accent-teal)', fontSize: '0.75rem', marginBottom: '0.15rem' }}>{vp.label}</strong>
                    <span>"{vp.text.substring(0, 30)}..."</span>
                  </div>
                  <Play size={14} style={{ color: 'var(--text-muted)' }} />
                </button>
              ))}
            </div>

            {/* Recording wave simulation */}
            {isRecording && (
              <div style={{
                marginTop: '1.25rem',
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderRadius: '8px',
                padding: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem'
              }}>
                <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                  <div style={{ width: '4px', height: '16px', background: 'var(--accent-indigo)', borderRadius: '2px', animation: 'pulseGlow 0.5s infinite alternate' }} />
                  <div style={{ width: '4px', height: '24px', background: 'var(--accent-indigo)', borderRadius: '2px', animation: 'pulseGlow 0.7s infinite alternate' }} />
                  <div style={{ width: '4px', height: '12px', background: 'var(--accent-indigo)', borderRadius: '2px', animation: 'pulseGlow 0.4s infinite alternate' }} />
                  <div style={{ width: '4px', height: '28px', background: 'var(--accent-indigo)', borderRadius: '2px', animation: 'pulseGlow 0.6s infinite alternate' }} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-indigo)' }}>
                  Listening... ({recordingTimer}s)
                </span>
              </div>
            )}
          </div>

          {/* Photo Analysis Selection */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Image size={18} style={{ color: 'var(--accent-teal)' }} />
              Wear-and-Tear Photo Analysis
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
              Select a mock inspection photo to feed the AI visual classification engine:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {analysisPresets.map((ap) => (
                <div
                  key={ap.id}
                  onClick={() => selectPhotoAnalysis(ap)}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: activeAnalysis?.id === ap.id ? '2px solid var(--accent-teal)' : '1px solid var(--border-color)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <div style={{
                    height: '70px',
                    background: ap.id === 'photo-1' ? 'linear-gradient(135deg, #115e59, #0f172a)' : 'linear-gradient(135deg, #881337, #0f172a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'rgba(255,255,255,0.6)'
                  }}>
                    {ap.title}
                  </div>
                  <div style={{ padding: '0.4rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {ap.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Analysis report drawer */}
            {activeAnalysis && (
              <div style={{
                marginTop: '1.25rem',
                borderTop: '1px dashed var(--border-color)',
                paddingTop: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}>
                <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Sparkles size={14} style={{ color: 'var(--accent-teal)' }} />
                  Visual Health Report
                </h4>
                
                {activeAnalysis.flaws.map((f, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                      <span style={{ color: 'var(--text-primary)' }}>{f.name}</span>
                      <span style={{ color: f.type === 'flaw' ? 'var(--accent-rose)' : 'var(--accent-emerald)' }}>
                        {f.status}
                      </span>
                    </div>
                    <span style={{ color: 'var(--text-muted)' }}>Estimated impact: {f.cost}</span>
                  </div>
                ))}

                <div style={{
                  background: 'rgba(6, 182, 212, 0.05)',
                  border: '1px solid rgba(6, 182, 212, 0.2)',
                  borderRadius: '6px',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)'
                }}>
                  <strong>Value Impact:</strong> {activeAnalysis.impact}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Conversation panel */}
        <div className="col-8 glass-card" style={{ height: '540px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1rem' }}>
          {/* Chat Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-emerald)', animation: 'pulseGlow 1s infinite alternate' }} />
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>AI Real Estate Expert</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => handleSendMessage("Compare South Extension vs Gurugram Sector 5 price indexes")}
                style={{ background: 'transparent', border: 'none', color: 'var(--accent-indigo)', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}
              >
                Compare Prices
              </button>
              <span style={{ color: 'var(--border-hover)' }}>|</span>
              <button 
                onClick={() => handleSendMessage("What is the RERA checklist for flats in Noida?")}
                style={{ background: 'transparent', border: 'none', color: 'var(--accent-indigo)', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}
              >
                RERA Checklist
              </button>
            </div>
          </div>

          {/* Messages list */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '75%',
                  background: m.sender === 'user' ? 'linear-gradient(135deg, var(--accent-indigo), var(--accent-violet))' : 'rgba(255,255,255,0.03)',
                  border: m.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  borderRadius: m.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  padding: '0.75rem 1rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              >
                <div style={{
                  fontSize: '0.9rem',
                  color: m.sender === 'user' ? 'white' : 'var(--text-primary)',
                  lineHeight: '1.4'
                }}>
                  {m.sender === 'user' 
                    ? m.text 
                    : (language === 'hi' && m.textHi) ? m.textHi : m.text
                  }
                </div>
                <div style={{
                  fontSize: '0.65rem',
                  color: m.sender === 'user' ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)',
                  textAlign: 'right',
                  marginTop: '0.3rem'
                }}>
                  {m.time}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{
                alignSelf: 'flex-start',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px 12px 12px 2px',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulseGlow 0.4s infinite alternate' }} />
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulseGlow 0.4s infinite alternate', animationDelay: '0.15s' }} />
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulseGlow 0.4s infinite alternate', animationDelay: '0.3s' }} />
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          {/* Form chat inputs */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}
          >
            <input
              type="text"
              placeholder={language === 'hi' ? "सवाल पूछें या फोटो अपलोड करें..." : "Ask a question or describe a property flaw..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="glass-input"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem' }}>
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AICompanion;
