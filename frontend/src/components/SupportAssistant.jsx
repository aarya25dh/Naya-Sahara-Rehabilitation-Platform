import { useEffect, useRef, useState } from 'react'
import { Icon, PageHeader } from './ui.jsx'
import { tx } from '../i18n.js'

// ─── Intent matching ────────────────────────────────────────────────────────

const INTENTS = [
  {
    id: 'greeting',
    patterns: ['hello', 'hi', 'namaste', 'नमस्ते', 'help', 'start', 'सुरु', 'मद्दत'],
    respond: (_, lang) => ({
      en: "Namaste! I'm your Naya Sahara support assistant. I can help you find organisations, explore training and job opportunities, understand notices, and navigate your member space. What would you like to know?",
      ne: 'नमस्ते! म तपाईंको नयाँ सहारा सहयोग सहायक हुँ। म तपाईंलाई संस्थाहरू खोज्न, तालिम र रोजगारीका अवसर हेर्न, सूचनाहरू बुझ्न, र तपाईंको सदस्य क्षेत्र चलाउन मद्दत गर्न सक्छु। तपाईंलाई के जान्न मन छ?',
    })[lang],
    followUps: ['find_org', 'training', 'notices'],
  },
  {
    id: 'find_org',
    patterns: ['organisation', 'organization', 'ngo', 'संस्था', 'संस्थाहरू', 'find support', 'सहयोग खोज', 'support'],
    respond: (ctx, lang) => {
      const verified = ctx.organizations.filter((o) => o.status === 'approved' || o.verificationStatus === 'verified')
      const names = verified.slice(0, 3).map((o) => o.name).join(', ')
      return {
        en: `There are ${verified.length} verified organisations on Naya Sahara offering support across Nepal. Some of them include: ${names}. You can browse and filter them in the Organizations section of your portal.`,
        ne: `नयाँ सहारामा नेपालभर सहयोग गर्ने ${verified.length} वटा प्रमाणित संस्थाहरू छन्। तीमध्ये केही यस्ता छन्: ${names}। तपाईं आफ्नो पोर्टलको संस्था खण्डमा गएर हेर्न र छान्न सक्नुहुन्छ।`,
      }[lang]
    },
    followUps: ['training', 'connect', 'notices'],
  },
  {
    id: 'training',
    patterns: ['training', 'तालिम', 'skill', 'सीप', 'vocational', 'व्यावसायिक', 'learn', 'सिक्न', 'course', 'workshop'],
    respond: (ctx, lang) => {
      const trainingNotices = ctx.notices.filter(
        (n) =>
          n.publicationStatus === 'published' &&
          n.reviewStatus === 'approved' &&
          (String(n.category || '').toLowerCase().includes('train') ||
            String(n.original || '').toLowerCase().includes('train') ||
            String(n.translation || '').toLowerCase().includes('train') ||
            String(n.category || '').toLowerCase().includes('workshop')),
      )
      if (trainingNotices.length) {
        const titles = trainingNotices.slice(0, 2).map((n) => n.title).join('; ')
        return {
          en: `I found ${trainingNotices.length} training-related notice(s). For example: ${titles}. Open the Notices section to read full details and deadlines.`,
          ne: `मैले ${trainingNotices.length} वटा तालिम सम्बन्धी सूचना फेला पारेँ। जस्तै: ${titles}। पूरा विवरण र अन्तिम मिति थाहा पाउन सूचना खण्ड खोल्नुहोस्।`,
        }[lang]
      }
      return {
        en: 'Vocational training opportunities are posted by NGOs in the Notices section. Browse there to find tailoring, computer basics, small business, and other skill programmes.',
        ne: 'व्यावसायिक तालिमका अवसरहरू संस्थाहरूले सूचना खण्डमा प्रकाशित गर्छन्। सिलाइ, कम्प्युटर, साना व्यवसाय लगायतका सीप कार्यक्रम त्यहाँ हेर्नुहोस्।',
      }[lang]
    },
    followUps: ['job', 'find_org', 'notices'],
  },
  {
    id: 'job',
    patterns: ['job', 'रोजगारी', 'employment', 'work', 'काम', 'earn', 'कमाइ', 'livelihood', 'आजीविका'],
    respond: (_, lang) => ({
      en: 'Employment and livelihood support notices are listed in the Notices section. Filter by category "Job" to find current openings and community employment programmes. Some organisations also connect members directly with employers.',
      ne: 'रोजगारी र आजीविका सहयोगका सूचनाहरू सूचना खण्डमा छन्। "रोजगारी" वर्गले छानेर हालका रिक्तताहरू र सामुदायिक रोजगारी कार्यक्रम हेर्न सकिन्छ। केही संस्थाहरूले सदस्यलाई रोजगारदातासँग सिधै जोड्छन्।',
    })[lang],
    followUps: ['training', 'find_org', 'notices'],
  },
  {
    id: 'notices',
    patterns: ['notice', 'सूचना', 'announcement', 'government', 'सरकार', 'grant', 'अनुदान', 'aid', 'financial'],
    respond: (ctx, lang) => {
      const published = ctx.notices.filter(
        (n) => n.publicationStatus === 'published' && n.reviewStatus === 'approved',
      )
      const govCount = published.filter((n) => n.source === 'gov' || n.sourceType === 'government').length
      const ngoCount = published.filter((n) => n.source !== 'gov' && n.sourceType !== 'government').length
      return {
        en: `The Notices section has ${published.length} current published notices — ${govCount} from the government and ${ngoCount} from NGOs. Each notice includes a plain-language explanation, deadline, and a read-aloud option. You can also switch between English and Nepali.`,
        ne: `सूचना खण्डमा हाल ${published.length} वटा प्रकाशित सूचनाहरू छन् — ${govCount} वटा सरकारी र ${ngoCount} वटा संस्थागत। प्रत्येक सूचनामा सरल व्याख्या, अन्तिम मिति र पढेर सुनाउने सुविधा छ। तपाईं नेपाली र अंग्रेजी बीच पनि स्विच गर्न सक्नुहुन्छ।`,
      }[lang]
    },
    followUps: ['training', 'job', 'find_org'],
  },
  {
    id: 'connect',
    patterns: ['connect', 'caseworker', 'केसकर्मी', 'contact', 'सम्पर्क', 'reach', 'talk', 'message', 'chat'],
    respond: (ctx, lang) => {
      const verifyingNgo = ctx.profile?.verifyingNgo || 'your assigned organisation'
      return {
        en: `You are connected with ${verifyingNgo}. You can send a message request to your assigned organisation from the Organizations section in your portal. Once they accept, you can have a private 1:1 text chat. No phone number or email is required.`,
        ne: `तपाईं ${verifyingNgo} सँग जोडिएको हुनुहुन्छ। आफ्नो पोर्टलको संस्था खण्डबाट आफ्नो सम्बद्ध संस्थालाई सन्देश अनुरोध पठाउन सक्नुहुन्छ। उनीहरूले स्वीकार गरेपछि निजी १:१ पाठ च्याट सुरु गर्न सकिन्छ। फोन नम्बर वा इमेल आवश्यक पर्दैन।`,
      }[lang]
    },
    followUps: ['privacy', 'find_org', 'messages_help'],
  },
  {
    id: 'messages_help',
    patterns: ['inbox', 'conversation', 'messages', 'सन्देश', 'read message', 'pending'],
    respond: (_, lang) => ({
      en: 'Your Messages section shows all your conversations with organisations. Requests stay pending until the organisation accepts them. You can also decline any request at any time.',
      ne: 'तपाईंको सन्देश खण्डमा संस्थाहरूसँगका सबै कुराकानी देखिन्छन्। संस्थाले स्वीकार नगरसम्म अनुरोध प्रतीक्षारत रहन्छ। तपाईं जुनसुकै बेला कुनै पनि अनुरोध अस्वीकार गर्न सक्नुहुन्छ।',
    })[lang],
    followUps: ['connect', 'privacy'],
  },
  {
    id: 'privacy',
    patterns: ['privacy', 'गोपनीयता', 'safe', 'सुरक्षित', 'anonymous', 'private', 'hidden', 'personal data', 'my data', 'information'],
    respond: (_, lang) => ({
      en: 'Your Naya Sahara account uses only a nickname and illustrated avatar — never your real name, phone, or email. No court records, medical histories, or offence details are ever stored. You control your community directory visibility and can hide your profile at any time from Profile & Privacy settings.',
      ne: 'तपाईंको नयाँ सहारा खातामा केवल उपनाम र चित्रित अवतार प्रयोग गरिन्छ — वास्तविक नाम, फोन वा इमेल कहिल्यै प्रयोग हुँदैन। कुनै कानुनी रेकर्ड, स्वास्थ्य विवरण वा कसुर इतिहास कहिल्यै राखिँदैन। तपाईं आफ्नो समुदाय निर्देशिका दृश्यता नियन्त्रण गर्न र जुनसुकै बेला प्रोफाइल लुकाउन सक्नुहुन्छ।',
    })[lang],
    followUps: ['connect', 'case_help'],
  },
  {
    id: 'case_help',
    patterns: ['case', 'केस', 'my support', 'सहयोग', 'progress', 'प्रगति', 'timeline', 'milestone'],
    respond: (_, lang) => ({
      en: 'Your support case and progress timeline are in the "My Case & Support" section of your portal. It shows your intake date, milestones reached, and any notes your caseworker has shared with you.',
      ne: 'तपाईंको सहयोग केस र प्रगति समयरेखा पोर्टलको "मेरो केस र सहयोग" खण्डमा छ। यसमा तपाईंको भर्ना मिति, पूरा भएका मुख्य चरणहरू, र केसकर्मीले साझा गरेका नोटहरू देखिन्छन्।',
    })[lang],
    followUps: ['connect', 'notices'],
  },
  {
    id: 'platform_help',
    patterns: ['how', 'use', 'navigate', 'explain', 'platform', 'what is', 'what can', 'feature', 'portal'],
    respond: (_, lang) => ({
      en: "Naya Sahara is a private support platform for women re-entering community life. As a member you can: browse verified NGOs, read notices (training, grants, jobs), view your support case timeline, connect with your caseworker, join the peer community directory, and explore opportunities — all without sharing personal information.",
      ne: 'नयाँ सहारा समुदायमा पुनः प्रवेश गर्ने महिलाहरूका लागि एक निजी सहयोग प्लेटफर्म हो। सदस्यका रूपमा तपाईं: प्रमाणित संस्थाहरू हेर्न, सूचनाहरू (तालिम, अनुदान, रोजगारी) पढ्न, आफ्नो सहयोग केस समयरेखा हेर्न, केसकर्मीसँग जोडिन, साथी समुदाय निर्देशिकामा सामेल हुन, र अवसरहरू हेर्न सक्नुहुन्छ — कुनै व्यक्तिगत जानकारी नदिई।',
    })[lang],
    followUps: ['find_org', 'notices', 'privacy'],
  },
  {
    id: 'emergency',
    patterns: ['emergency', 'danger', 'unsafe', 'help now', 'crisis', 'abuse', 'violence', 'सुरक्षित छैन', 'खतरा'],
    respond: (_, lang) => ({
      en: 'If you are in immediate danger, please contact Nepal Police at 100 or the Women and Children Service Centre at 1145. Naya Sahara is a support platform, not an emergency service. Your caseworker and assigned organisation can also provide urgent referrals.',
      ne: 'यदि तपाईं तत्काल खतरामा हुनुहुन्छ भने, कृपया नेपाल प्रहरी १०० वा महिला तथा बालबालिका सेवा केन्द्र ११४५ मा सम्पर्क गर्नुहोस्। नयाँ सहारा एक सहयोग प्लेटफर्म हो, आपतकालीन सेवा होइन। तपाईंको केसकर्मी र सम्बद्ध संस्थाले पनि तत्काल सहयोग दिन सक्छन्।',
    })[lang],
    followUps: ['connect', 'find_org'],
  },
  {
    id: 'donate',
    patterns: ['donate', 'सहयोग', 'contribution', 'fund', 'money', 'financial help'],
    respond: (_, lang) => ({
      en: 'You can support the work of verified NGOs through the Donate section. Choose an organisation, select an amount and payment method, and your contribution will be recorded. Payment gateway integration is currently in offline mode.',
      ne: 'तपाईं दान खण्डबाट प्रमाणित संस्थाहरूको कार्यलाई सहयोग गर्न सक्नुहुन्छ। संस्था छान्नुहोस्, रकम र भुक्तानी विधि छनोट गर्नुहोस् — तपाईंको योगदान दर्ता हुन्छ। भुक्तानी प्रवेशद्वार एकीकरण हाल अफलाइन मोडमा छ।',
    })[lang],
    followUps: ['find_org', 'notices'],
  },
  {
    id: 'unknown',
    patterns: [],
    respond: (_, lang) => ({
      en: "I'm not sure I understood that. I can help with: finding organisations, training opportunities, government and NGO notices, connecting with your caseworker, privacy and safety features, or how to use the platform. What would you like to know?",
      ne: 'मैले त्यो राम्रोसँग बुझिनँ। म यी विषयमा मद्दत गर्न सक्छु: संस्थाहरू खोज्न, तालिम अवसरहरू, सरकारी र संस्थागत सूचनाहरू, केसकर्मीसँग जोडिन, गोपनीयता र सुरक्षा सुविधाहरू, वा प्लेटफर्म कसरी प्रयोग गर्ने। तपाईंलाई के जान्न मन छ?',
    })[lang],
    followUps: ['find_org', 'training', 'notices', 'privacy'],
  },
]

const INTENT_LABELS = {
  find_org: { en: 'Find organisations', ne: 'संस्थाहरू खोज्नुहोस्' },
  training: { en: 'Training opportunities', ne: 'तालिम अवसरहरू' },
  job: { en: 'Employment support', ne: 'रोजगारी सहयोग' },
  notices: { en: 'Browse notices', ne: 'सूचनाहरू हेर्नुहोस्' },
  connect: { en: 'Connect with caseworker', ne: 'केसकर्मीसँग जोडिनुहोस्' },
  privacy: { en: 'Privacy & safety', ne: 'गोपनीयता र सुरक्षा' },
  case_help: { en: 'My support journey', ne: 'मेरो सहयोग यात्रा' },
  platform_help: { en: 'How to use Naya Sahara', ne: 'नयाँ सहारा कसरी प्रयोग गर्ने' },
  emergency: { en: 'I need urgent help', ne: 'मलाई तत्काल सहयोग चाहिन्छ' },
  messages_help: { en: 'About messages', ne: 'सन्देशहरूबारे' },
}

const STARTER_INTENTS = ['find_org', 'training', 'notices', 'privacy', 'platform_help', 'emergency']

function matchIntent(text) {
  const lower = text.toLowerCase()
  for (const intent of INTENTS) {
    if (intent.id === 'unknown') continue
    if (intent.patterns.some((p) => lower.includes(p))) return intent
  }
  return INTENTS.find((i) => i.id === 'unknown')
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function SupportAssistant({ language, notices = [], organizations = [], memberProfile }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [followUps, setFollowUps] = useState(STARTER_INTENTS)
  const [started, setStarted] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const ctx = { notices, organizations, profile: memberProfile }

  const addBotMessage = (text, nextFollowUps = []) => {
    const msg = { id: Date.now() + Math.random(), role: 'assistant', text, time: new Date() }
    setMessages((prev) => [...prev, msg])
    setFollowUps(nextFollowUps)
  }

  const handleStart = () => {
    setStarted(true)
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      const intro = language === 'ne'
        ? 'नमस्ते! म तपाईंको नयाँ सहारा सहयोग सहायक हुँ। तलका प्रश्नहरू मध्ये कुनै छान्नुहोस् वा आफैं लेख्नुहोस्।'
        : "Namaste! I'm your Naya Sahara support assistant. Choose a question below or type your own."
      addBotMessage(intro, STARTER_INTENTS)
    }, 600)
  }

  const handleSend = (text) => {
    const trimmed = (text || input).trim()
    if (!trimmed || typing) return

    setInput('')
    const userMsg = { id: Date.now(), role: 'user', text: trimmed, time: new Date() }
    setMessages((prev) => [...prev, userMsg])
    setFollowUps([])
    setTyping(true)

    setTimeout(() => {
      const intent = matchIntent(trimmed)
      const response = intent.respond(ctx, language)
      setTyping(false)
      addBotMessage(response, intent.followUps || [])
    }, 700 + Math.random() * 400)
  }

  const handleReset = () => {
    setMessages([])
    setFollowUps(STARTER_INTENTS)
    setStarted(false)
    setTyping(false)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!started) {
    return (
      <>
        <PageHeader
          description={tx(language,
            'Ask questions about organisations, training, notices, privacy, and how Naya Sahara works.',
            'संस्थाहरू, तालिम, सूचनाहरू, गोपनीयता, र नयाँ सहारा कसरी काम गर्छ भन्नेबारे प्रश्नहरू सोध्नुहोस्।',
          )}
          title={tx(language, 'Support Assistant', 'सहयोग सहायक')}
        />
        <div className="assistant-welcome-card">
          <div className="assistant-welcome-icon">
            <Icon name="support_agent" size={40} />
          </div>
          <h2>{tx(language, 'How can I help you today?', 'आज म तपाईंलाई कसरी मद्दत गर्न सक्छु?')}</h2>
          <p>
            {tx(language,
              'I can help you find organisations, explore opportunities, understand notices, and navigate your support journey — in Nepali or English.',
              'म तपाईंलाई संस्थाहरू खोज्न, अवसरहरू हेर्न, सूचनाहरू बुझ्न, र आफ्नो सहयोग यात्रा थाहा पाउन सहयोग गर्न सक्छु — नेपालीमा वा अंग्रेजीमा।',
            )}
          </p>
          <div className="assistant-starter-grid">
            {STARTER_INTENTS.map((intentId) => {
              const label = INTENT_LABELS[intentId]
              return (
                <button
                  className="assistant-starter-btn"
                  key={intentId}
                  onClick={() => {
                    setStarted(true)
                    const userMsg = { id: Date.now(), role: 'user', text: label[language] || label.en, time: new Date() }
                    setMessages([userMsg])
                    setFollowUps([])
                    setTyping(true)
                    setTimeout(() => {
                      const intent = INTENTS.find((i) => i.id === intentId) || INTENTS.find((i) => i.id === 'unknown')
                      const response = intent.respond(ctx, language)
                      setTyping(false)
                      addBotMessage(response, intent.followUps || [])
                    }, 700)
                  }}
                  type="button"
                >
                  {label[language] || label.en}
                </button>
              )
            })}
          </div>
          <button className="button button-primary assistant-start-btn" onClick={handleStart} type="button">
            <Icon name="chat" size={18} />
            {tx(language, 'Start a conversation', 'कुराकानी सुरु गर्नुहोस्')}
          </button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        action={
          <button className="button button-secondary" onClick={handleReset} type="button">
            <Icon name="refresh" size={17} />
            {tx(language, 'New conversation', 'नयाँ कुराकानी')}
          </button>
        }
        description={tx(language,
          'Ask questions about support, organisations, training, notices, and privacy.',
          'सहयोग, संस्थाहरू, तालिम, सूचनाहरू र गोपनीयताबारे प्रश्न सोध्नुहोस्।',
        )}
        title={tx(language, 'Support Assistant', 'सहयोग सहायक')}
      />

      <div className="assistant-layout">
        <div className="assistant-chat-window" aria-live="polite" aria-label={tx(language, 'Conversation', 'कुराकानी')}>
          {messages.map((msg) => (
            <div className={`assistant-msg assistant-msg-${msg.role}`} key={msg.id}>
              {msg.role === 'assistant' && (
                <span className="assistant-avatar" aria-hidden="true">
                  <Icon name="support_agent" size={20} />
                </span>
              )}
              <div className="assistant-bubble">
                <p>{msg.text}</p>
                <time className="assistant-time" dateTime={msg.time.toISOString()}>
                  {formatTime(msg.time)}
                </time>
              </div>
            </div>
          ))}

          {typing && (
            <div className="assistant-msg assistant-msg-assistant">
              <span className="assistant-avatar" aria-hidden="true">
                <Icon name="support_agent" size={20} />
              </span>
              <div className="assistant-bubble assistant-typing">
                <span className="assistant-typing-dot" />
                <span className="assistant-typing-dot" />
                <span className="assistant-typing-dot" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {followUps.length > 0 && !typing && (
          <div className="assistant-followups">
            {followUps.slice(0, 4).map((intentId) => {
              const label = INTENT_LABELS[intentId]
              if (!label) return null
              return (
                <button
                  className="assistant-followup-btn"
                  key={intentId}
                  onClick={() => handleSend(label[language] || label.en)}
                  type="button"
                >
                  {label[language] || label.en}
                </button>
              )
            })}
          </div>
        )}

        <form className="assistant-input-row" onSubmit={(e) => { e.preventDefault(); handleSend() }}>
          <div className="assistant-input-wrap">
            <input
              aria-label={tx(language, 'Your message', 'तपाईंको सन्देश')}
              className="input-control assistant-input"
              disabled={typing}
              onKeyDown={handleKeyDown}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tx(language, 'Ask a question…', 'प्रश्न सोध्नुहोस्…')}
              ref={inputRef}
              value={input}
            />
            <button
              aria-label={tx(language, 'Send', 'पठाउनुहोस्')}
              className="assistant-send-btn"
              disabled={!input.trim() || typing}
              type="submit"
            >
              <Icon name="send" size={19} />
            </button>
          </div>
          <p className="assistant-disclaimer">
            {tx(language,
              'This assistant uses local knowledge only. For urgent help, contact your caseworker or Nepal Police (100).',
              'यो सहायकले केवल स्थानीय जानकारी प्रयोग गर्छ। तत्काल सहयोगका लागि केसकर्मी वा नेपाल प्रहरी (१००) मा सम्पर्क गर्नुहोस्।',
            )}
          </p>
        </form>
      </div>
    </>
  )
}
