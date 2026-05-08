import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp, LANG_MAP } from '../context/AppContext'
import { Mic, MicOff, X } from 'lucide-react'

const machineKW = ['tractor','rent','machine','டிராக்டர்','वाडகை','ट्रैक्टर','किराय','ട്രാക്ടർ','వాడక','ట్రాక్టర్','ಟ್ರಾಕ್ಟರ್','ಬಾಡಿಗೆ','இயந்திரம்','యంత్రం','യന്ത്രം','ಯಂತ್ರ']
const workerKW = ['worker','labor','hire','தொழிலாளர்','मजदूर','भर्ती','തൊഴിലാളി','నియమించు','కూలీ','ಕೆಲಸಗಾರ','ನೇಮಿಸಿ','பணியமர்த்து']
const cropKW = ['sell','crop','rice','பயிர்','फसल','വിള','పంట','ಬೆಳೆ','விற்பனை','அம்மகம்','बेच','അമ്മ','అమ్మ','ಮಾರಾಟ']
const bookingKW = ['booking','status','புக்கிங்','நிலை','बुकिंग','स्थिति','ബുക്കിംഗ്','బుకింగ్','ಬುಕಿಂಗ್','முன்பதிவு']
const weatherKW = ['weather','வானிலை','मौसम','കാലാവസ്ഥ','వాతావరణం','ಹವಾಮಾನ']
const priceKW = ['price','market','விலை','भाव','വില','ధర','ಬೆಲೆ','சந்தை']
const learnKW = ['learn','video','teach','பயில்','கற்று','வீடியோ','सिख','वीडियो','പഠിക്കുക','വീഡിയോ','నేర్చుకో','వీడియో','ಕಲಿ','ವೀಡಿಯೊ']
const paddyKW = ['paddy', 'yield', 'நெல்']
const droneKW = ['drone', 'spraying', 'ட்ரோன்']

const resp: Record<string, Record<string, string>> = {
  machine: { ta:'இயந்திரம் வாடகை பக்கம் செல்கிறது...', en:'Opening machine rental page...', hi:'मशीन किराये पेज पर जा रहा हूँ...', ml:'യന്ത്രം വാടക പേജ് തുറക്കുന്നു...', te:'యంత్రం అద్దె పేజీకి వెళ్తున్నాను...', kn:'ಯಂತ್ರ ಬಾಡಿಗೆ ಪುಟ ತೆರೆಯಲಾಗುತ್ತಿದೆ...' },
  worker: { ta:'தொழிலாளர் பக்கம் செல்கிறது...', en:'Opening labor hiring page...', hi:'मजदूर पेज पर जा रहा हूँ...', ml:'തൊഴിലാളി പേജ് തുറക്കുന്നു...', te:'కూలీల పేజీకి వెళ్తున్నాను...', kn:'ಕೆಲಸಗಾರರ ಪುಟ ತೆರೆಯಲಾಗುತ್ತಿದೆ...' },
  crop: { ta:'பயிர் விற்பனை பக்கம் செல்கிறது...', en:'Opening crop selling page...', hi:'फसल बेचने पेज पर जा रहा हूँ...', ml:'വിള വിൽപ്പന പേജ് തുറക്കുന്നു...', te:'పంట అమ్మకం పేజీకి వెళ్తున్నాను...', kn:'ಬೆಳೆ ಮಾರಾಟ ಪುಟ ತೆರೆಯಲಾಗುತ್ತಿದೆ...' },
  booking: { ta:'எனது முன்பதிவுகள் பக்கம் செல்கிறது...', en:'Opening your bookings...', hi:'आपकी बुकिंग खोल रहा हूँ...', ml:'നിങ്ങളുടെ ബുക്കിംഗ് തുറക്കുന്നു...', te:'మీ బుకింగ్ తెరుస్తున్నాను...', kn:'ನಿಮ್ಮ ಬುಕಿಂಗ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ...' },
  weather: { ta:'இன்று 32°C, ஓரளவு மேகமூட்டம்', en:'Today 32°C, partly cloudy', hi:'आज 32°C, आंशिक बादल', ml:'ഇന്ന് 32°C, ഭാഗികമായി മേഘാവൃതം', te:'ఈరోజు 32°C, పాక్షికంగా మేఘావృతం', kn:'ಇಂದು 32°C, ಭಾಗಶಃ ಮೋಡ' },
  price: { ta:'நெல் ₹2,600/குவிண்டால்', en:'Paddy ₹2,600/quintal', hi:'धान ₹2,600/क्विंटल', ml:'നെല്ല് ₹2,600/ക്വിന്റൽ', te:'వరి ₹2,600/క్వింటాల్', kn:'ಭತ್ತ ₹2,600/ಕ್ವಿಂಟಾಲ್' },
  learn: { ta:'கற்றல் வீடியோக்கள் திறக்கப்படுகின்றன...', en:'Opening learning videos...', hi:'सीखने वाले वीडियो खोल रहा हूँ...', ml:'പഠന വീഡിയോകൾ തുറക്കുന്നു...', te:'నేర్చుకునే వీడియోలను తెరుస్తున్నాను...', kn:'ಕಲಿಯುವ ವೀಡಿಯೊಗಳನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...' },
  paddyAns: { ta:'தரமான விதைகளைப் பயன்படுத்தவும், சரியான நீர்மட்டத்தை பராமரிக்கவும், சரியான கட்டத்தில் உரத்தைப் பயன்படுத்தவும் மற்றும் பூச்சிகளைத் தொடர்ந்து கண்காணிக்கவும். கீழே உள்ள நெல் சாகுபடி வீடியோக்களை நீங்கள் பார்க்கலாம்.', en:'Use quality seeds, maintain proper water level, apply fertilizer at the correct stage, and monitor pests regularly. You can watch the paddy cultivation videos below.', hi:'गुणवत्ता वाले बीजों का उपयोग करें, उचित जल स्तर बनाए रखें, सही चरण पर उर्वरक डालें और नियमित रूप से कीटों की निगरानी करें। आप धान की खेती के वीडियो नीचे देख सकते हैं।', ml:'ഗുണമേന്മയുള്ള വിത്തുകൾ ഉപയോഗിക്കുക, ശരിയായ ജലനിരപ്പ് നിലനിർത്തുക, ശരിയായ ഘട്ടത്തിൽ വളം പ്രയോഗിക്കുക, കീടങ്ങളെ കൃത്യമായി നിരീക്ഷിക്കുക.', te:'నాణ్యమైన విత్తనాలను ఉపయోగించండి, సరైన నీటి మట్టాన్ని నిర్వహించండి, సరైన దశలో ఎరువులు వేయండి మరియు తెగుళ్ళను క్రమం తప్పకుండా పర్యవేక్షించండి.', kn:'ಗುಣಮಟ್ಟದ ಬೀಜಗಳನ್ನು ಬಳಸಿ, ಸರಿಯಾದ ನೀರಿನ ಮಟ್ಟವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ, ಸರಿಯಾದ ಹಂತದಲ್ಲಿ ರಸಗೊಬ್ಬರವನ್ನು ಅನ್ವಯಿಸಿ ಮತ್ತು ಕೀಟಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.' },
  droneAns: { ta:'ட்ரோன் தெளிப்பு பயிர்களை விரைவாகவும் சமமாகவும் மறைக்க உதவுகிறது. சரியான இரசாயன அளவை தேர்வு செய்யவும், காற்றோட்டமான சூழ்நிலைகளை தவிர்க்கவும் மற்றும் பாதுகாப்பு வழிமுறைகளை பின்பற்றவும். தொடர்புடைய வீடியோக்கள் கீழே காட்டப்பட்டுள்ளன.', en:'Drone spraying helps cover crops quickly and evenly. Choose the correct chemical dose, avoid windy conditions, and follow safety instructions. Related videos are shown below.', hi:'ड्रोन स्प्रे से फसलों को जल्दी और समान रूप से कवर करने में मदद मिलती है। सही रासायनिक खुराक चुनें, हवा की स्थिति से बचें और सुरक्षा निर्देशों का पालन करें। संबंधित वीडियो नीचे दिखाए गए हैं।', ml:'ഡ്രോൺ സ്പ്രേ ചെയ്യുന്നത് വിളകൾ വേഗത്തിലും തുല്യമായും മൂടാൻ സഹായിക്കുന്നു. ശരിയായ രാസ അളവ് തിരഞ്ഞെടുക്കുക, കാറ്റുള്ള സാഹചര്യങ്ങൾ ഒഴിവാക്കുക, സുരക്ഷാ നിർദ്ദേശങ്ങൾ പാലിക്കുക.', te:'డ్రోన్ స్ప్రే చేయడం పంటలను త్వరగా మరియు సమానంగా కవర్ చేయడానికి సహాయపడుతుంది. సరైన రసాయన మోతాదును ఎంచుకోండి, గాలులతో కూడిన పరిస్థితులను నివారించండి మరియు భద్రతా సూచనలను అనుసరించండి.', kn:'ಡ್ರೋನ್ ಸಿಂಪಡಿಸುವಿಕೆಯು ಬೆಳೆಗಳನ್ನು ತ್ವರಿತವಾಗಿ ಮತ್ತು ಸಮವಾಗಿ ಕವರ್ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಸರಿಯಾದ ರಾಸಾಯನಿಕ ಪ್ರಮಾಣವನ್ನು ಆರಿಸಿ, ಗಾಳಿಯ ಪರಿಸ್ಥಿತಿಗಳನ್ನು ತಪ್ಪಿಸಿ ಮತ್ತು ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ.' },
  fallback: { ta:'மன்னிக்கவும், மீண்டும் முயற்சிக்கவும்', en:'Try: "Rent tractor", "Hire workers", "Sell crops"', hi:'कहें: "ट्रैक्टर किराये पर", "मजदूर भर्ती", "फसल बेचें"', ml:'പറയൂ: "ട്രാക്ടർ വാടക", "തൊഴിലാളി", "വിള"', te:'చెప్పండి: "ట్రాక్టర్ అద్దె", "కూలీలు", "పంట అమ్మకం"', kn:'ಹೇಳಿ: "ಟ್ರಾಕ್ಟರ್ ಬಾಡಿಗೆ", "ಕೆಲಸಗಾರ", "ಬೆಳೆ ಮಾರಾಟ"' },
}
const youSaid: Record<string,string> = { ta:'நீங்கள் சொன்னது:', en:'You said:', hi:'आपने कहा:', ml:'നിങ്ങൾ പറഞ്ഞത്:', te:'మీరు చెప్పింది:', kn:'ನೀವು ಹೇಳಿದ್ದು:' }

export default function VoiceAssistant() {
  const { voiceActive, toggleVoice, t, language } = useApp()
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [isListening, setIsListening] = useState(false)
  const navigate = useNavigate()

  const match = (text: string, kws: string[]) => kws.some(k => text.includes(k))

  const processCommand = useCallback((text: string) => {
    let responseText = '';
    const lower = text.toLowerCase()
    if (match(lower, paddyKW)) {
      responseText = resp.paddyAns[language]; setTimeout(() => { navigate('/learn'); toggleVoice() }, 5000)
    } else if (match(lower, droneKW)) {
      responseText = resp.droneAns[language]; setTimeout(() => { navigate('/learn'); toggleVoice() }, 5000)
    } else if (match(lower, learnKW)) {
      responseText = resp.learn[language]; setTimeout(() => { navigate('/learn'); toggleVoice() }, 1500)
    } else if (match(lower, machineKW)) {
      responseText = resp.machine[language]; setTimeout(() => { navigate('/machines'); toggleVoice() }, 1500)
    } else if (match(lower, workerKW)) {
      responseText = resp.worker[language]; setTimeout(() => { navigate('/workers'); toggleVoice() }, 1500)
    } else if (match(lower, cropKW)) {
      responseText = resp.crop[language]; setTimeout(() => { navigate('/crops'); toggleVoice() }, 1500)
    } else if (match(lower, bookingKW)) {
      responseText = resp.booking[language]; setTimeout(() => { navigate('/profile'); toggleVoice() }, 1500)
    } else if (match(lower, weatherKW)) {
      responseText = resp.weather[language]
    } else if (match(lower, priceKW)) {
      responseText = resp.price[language]
    } else {
      responseText = resp.fallback[language]
    }
    
    setResponse(responseText)
    
    // TTS response
    if ('speechSynthesis' in window) {
      setTimeout(() => {
        const u = new SpeechSynthesisUtterance(responseText || resp.fallback[language])
        u.lang = LANG_MAP[language].speechCode
        window.speechSynthesis.speak(u)
      }, 200)
    }
  }, [language, navigate, toggleVoice])

  const startListening = useCallback(() => {
    setIsListening(true); setTranscript(''); setResponse('')
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      const recognition = new SR()
      recognition.lang = LANG_MAP[language].speechCode
      recognition.continuous = false
      recognition.interimResults = true
      recognition.onresult = (event: any) => {
        const text = Array.from(event.results).map((r: any) => r[0].transcript).join('')
        setTranscript(text)
        if (event.results[0].isFinal) { setIsListening(false); processCommand(text) }
      }
      recognition.onerror = () => { setIsListening(false); setResponse(resp.fallback[language]) }
      recognition.onend = () => setIsListening(false)
      recognition.start()
    } else {
      setTimeout(() => {
        const demo = language === 'ta' ? 'டிராக்டர் வாடகை' : 'Rent tractor nearby'
        setTranscript(demo); setIsListening(false); processCommand(demo)
      }, 2000)
    }
  }, [language, processCommand])

  useEffect(() => { if (voiceActive) startListening() }, [voiceActive, startListening])

  return (
    <>
      <button className={`voice-fab ${voiceActive ? 'active' : ''}`} onClick={toggleVoice} aria-label="Voice Assistant"><Mic size={24} /></button>
      {voiceActive && (
        <div className="voice-panel" onClick={e => { if (e.target === e.currentTarget) toggleVoice() }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>{t('aiAssistant')}</h2>
          <p style={{ opacity: 0.8, marginBottom: 24 }}>{isListening ? t('listening') : t('speakNow')}</p>
          <div className="voice-waveform">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="voice-bar" style={{ animationPlayState: isListening ? 'running' : 'paused', height: isListening ? undefined : '8px' }} />
            ))}
          </div>
          {transcript && (
            <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px 20px', borderRadius: 12, marginTop: 16 }}>
              <p style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: 4 }}>{youSaid[language]}</p>
              <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>"{transcript}"</p>
            </div>
          )}
          {response && (
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px 20px', borderRadius: 12, marginTop: 12 }}>
              <p style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: 4 }}>AgriLink:</p>
              <p style={{ fontSize: '1rem' }}>{response}</p>
            </div>
          )}
          <button onClick={() => { if (!isListening) startListening() }} className="btn btn-outline" style={{ marginTop: 24, color: '#fff', borderColor: '#fff', gap: 8 }}>
            {isListening ? <><MicOff size={16} /> {t('listening')}</> : <><Mic size={16} /> {t('speakNow')}</>}
          </button>
          <button onClick={toggleVoice} style={{ marginTop: 16, background: 'none', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <X size={16} /> {t('cancel')}
          </button>
        </div>
      )}
    </>
  )
}
