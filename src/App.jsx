import { useState, useEffect, useRef } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { FiMic, FiMicOff } from 'react-icons/fi'
import { FiCalendar, FiBarChart2, FiFileText, FiSettings, FiUser, FiPlus, FiBookOpen, FiZap, FiEdit3, FiMoreHorizontal, FiChevronLeft, FiChevronRight, FiHeart, FiMessageCircle, FiTrendingUp, FiArrowUp, FiArrowDown, FiCheck, FiSend, FiLinkedin, FiMoon, FiSun } from 'react-icons/fi'
import './App.css'

const ORB_LIGHT = 'https://lottie.host/6245f6ea-0b1c-4544-beb7-f4b7521733d2/SHkDRUq9Mh.lottie'
const ORB_DARK = 'https://lottie.host/7bb65222-b60e-47fd-b03b-cf134c036ff9/vDRqri2qBK.lottie'

const prompts = [
  "What do you want to talk about?",
  "How did you change the world today?",
  "What's on your mind right now?",
  "Tell me about your latest idea.",
  "What story do you want to share?",
  "What made you think today?",
  "What are you working on?",
  "What problem are you solving?",
]

const placeholders = [
  "Type something here...",
  "Drag and drop files here...",
  "Today I learned something new about...",
  "I've been thinking about how to...",
  "Here's an idea that could change...",
  "What if we could build a world where...",
  "The most interesting thing I read today was...",
  "I want to write about...",
  "Something I'm passionate about is...",
  "A challenge I'm working through is...",
]

const fonts = [
  { label: 'Inter', value: "'Inter', sans-serif" },
  { label: 'Serif', value: "'Georgia', serif" },
  { label: 'Mono', value: "'SF Mono', 'Fira Code', monospace" },
  { label: 'Cursive', value: "'Dancing Script', cursive" },
]

const tabs = [
  { label: 'Create Business', icon: FiEdit3 },
  { label: 'Calendar', icon: FiCalendar },
  { label: 'Exchange', icon: FiBarChart2 },
  { label: 'Hire Human', icon: FiFileText },
]

const moreTabs = [
  { label: 'Notes', icon: FiBookOpen },
  { label: 'Ideas', icon: FiZap },
  { label: 'Inspiration', icon: FiBookOpen },
]

// Word mood mapping — shifts hue based on tone
const moodWords = {
  // Warm/passionate (reds/oranges 0-40)
  love: 0, passion: 10, fire: 15, bold: 20, power: 25, energy: 30, excited: 35,
  // Positive/happy (yellows/greens 40-120)
  happy: 50, joy: 55, great: 60, amazing: 70, wonderful: 80, growth: 90, nature: 100, hope: 110, peace: 120,
  // Calm/thoughtful (blues/teals 160-220)
  think: 170, calm: 180, idea: 190, learn: 195, create: 200, build: 210, dream: 220,
  // Creative/mystical (purples 260-320)
  imagine: 260, inspire: 270, magic: 280, art: 290, design: 300, vision: 310, future: 320,
  // Challenge/intensity (deep reds/magentas 330-360)
  change: 330, challenge: 340, problem: 345, solve: 350, fight: 355, world: 360,
}

// Predictive text — next word suggestions based on common phrases
const predictions = {
  'i': ['think', 'want', 'believe', 'feel', 'love'],
  'i think': ['that', 'about', 'we', 'it'],
  'i want': ['to', 'a', 'the', 'more'],
  'i want to': ['build', 'create', 'learn', 'share', 'write'],
  'i believe': ['that', 'in', 'we'],
  'i feel': ['like', 'that', 'good', 'inspired'],
  'the': ['world', 'future', 'best', 'idea', 'problem'],
  'we': ['can', 'should', 'need', 'could', 'are'],
  'we can': ['build', 'create', 'change', 'make', 'do'],
  'we should': ['try', 'build', 'think', 'focus', 'start'],
  'how': ['to', 'can', 'do', 'about', 'does'],
  'how to': ['build', 'create', 'make', 'solve', 'start'],
  'what': ['if', 'about', 'do', 'is', 'are'],
  'what if': ['we', 'the', 'there', 'I'],
  'this': ['is', 'could', 'will', 'was'],
  'it': ['is', 'was', 'could', 'will', 'would'],
  'my': ['idea', 'goal', 'vision', 'plan', 'dream'],
  'today': ['I', 'we', 'was', 'is'],
  'today i': ['learned', 'built', 'created', 'started', 'discovered'],
  'a': ['new', 'better', 'great', 'simple'],
  'a new': ['way', 'idea', 'approach', 'design', 'project'],
  'lets': ['build', 'create', 'try', 'start', 'make'],
  "let's": ['build', 'create', 'try', 'start', 'make'],
  'here': ['is', 'are'],
  "here's": ['an', 'a', 'my', 'the'],
  'there': ['is', 'are', 'was', 'should'],
}

// Mock data for tab views
const mockPosts = [
  { id: 1, title: 'Why AI Will Transform Content Creation', preview: 'The intersection of artificial intelligence and creative writing is closer than you think...', likes: 342, comments: 47, popular: true, rotation: -2 },
  { id: 2, title: 'My Journey into Product Design', preview: 'Three years ago I made a career switch that changed everything. Here\'s what I learned...', likes: 218, comments: 31, popular: false, rotation: 1.5 },
  { id: 3, title: '5 Lessons from Building a Startup', preview: 'Failure taught me more than any success ever could. Let me share the hard truths...', likes: 567, comments: 89, popular: true, rotation: -1 },
  { id: 4, title: 'The Future of Remote Work', preview: 'We\'re not going back to offices. But the future of remote isn\'t what you expect...', likes: 156, comments: 22, popular: false, rotation: 2 },
  { id: 5, title: 'How I Read 52 Books This Year', preview: 'It\'s not about speed reading. It\'s about building a system that works for you...', likes: 423, comments: 63, popular: true, rotation: -1.5 },
  { id: 6, title: 'Leadership in the Age of AI', preview: 'The skills that made you a great manager in 2020 won\'t cut it in 2025...', likes: 89, comments: 12, popular: false, rotation: 0.5 },
]

const mockIdeas = [
  { id: 1, name: 'Sarah Chen', avatar: '👩‍💻', snippet: 'Just shipped our new AI feature — the response from users has been incredible. Here\'s what we learned about building with LLMs...', likes: 1243, comments: 156 },
  { id: 2, name: 'Marcus Johnson', avatar: '👨‍🎨', snippet: 'Hot take: Most "productivity hacks" are just procrastination in disguise. The real hack is doing the boring work consistently.', likes: 892, comments: 234 },
  { id: 3, name: 'Priya Patel', avatar: '👩‍🔬', snippet: 'Our team just published groundbreaking research on quantum computing applications in drug discovery. Thread 🧵', likes: 2341, comments: 312 },
  { id: 4, name: 'Alex Rivera', avatar: '👨‍💼', snippet: 'I interviewed 50 CEOs about their morning routines. The #1 thing they all have in common isn\'t what you\'d expect...', likes: 567, comments: 89 },
  { id: 5, name: 'Emma Liu', avatar: '👩‍🏫', snippet: 'After 10 years in education, I\'m moving to EdTech. The classroom model is broken, and here\'s how we fix it.', likes: 1567, comments: 201 },
  { id: 6, name: 'David Kim', avatar: '👨‍🚀', snippet: 'Built a side project that now makes more than my day job. The key? I solved MY problem first.', likes: 3421, comments: 445 },
]

const mockStocks = [
  { ticker: 'AAPL', name: 'Apple Inc.', price: 198.45, change: 2.34, pct: 1.19, up: true, trend: [40, 42, 38, 45, 43, 48, 50] },
  { ticker: 'MSFT', name: 'Microsoft', price: 421.78, change: -3.12, pct: -0.73, up: false, trend: [60, 58, 62, 55, 57, 53, 52] },
  { ticker: 'GOOGL', name: 'Alphabet', price: 175.23, change: 4.56, pct: 2.67, up: true, trend: [30, 33, 31, 36, 38, 42, 45] },
  { ticker: 'NVDA', name: 'NVIDIA', price: 892.10, change: 15.67, pct: 1.79, up: true, trend: [50, 55, 52, 58, 62, 65, 70] },
  { ticker: 'META', name: 'Meta', price: 534.89, change: -8.23, pct: -1.51, up: false, trend: [70, 68, 72, 65, 63, 60, 58] },
  { ticker: 'TSLA', name: 'Tesla', price: 245.67, change: 7.89, pct: 3.32, up: true, trend: [35, 32, 38, 40, 37, 44, 48] },
]

const statCards = [
  { label: 'Post Views', value: '24.5K', change: '+12%', up: true },
  { label: 'Engagement Rate', value: '4.8%', change: '+0.3%', up: true },
  { label: 'Followers', value: '3,241', change: '+89', up: true },
  { label: 'Top Post', value: '567', subtitle: 'likes this week', change: '-5%', up: false },
]

const barData = [65, 40, 80, 55, 90, 70, 45]
const barLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// ===== Tab View Components =====

// Content calendar — scheduled posts mapped to days
const scheduledPosts = {
  3: [{ title: 'AI Content Creation', status: 'published', color: '#22c55e' }],
  5: [{ title: '5 Startup Lessons', status: 'published', color: '#22c55e' }],
  8: [{ title: 'Remote Work Future', status: 'published', color: '#22c55e' }],
  11: [{ title: 'Product Design Journey', status: 'scheduled', color: '#3b82f6' }],
  14: [{ title: 'Reading 52 Books', status: 'scheduled', color: '#3b82f6' }],
  17: [{ title: 'Leadership & AI', status: 'draft', color: '#f59e0b' }, { title: 'Weekly Roundup', status: 'scheduled', color: '#3b82f6' }],
  20: [{ title: 'Building in Public', status: 'draft', color: '#f59e0b' }],
  24: [{ title: 'Year in Review', status: 'idea', color: '#a855f7' }],
  28: [{ title: 'Predictions 2027', status: 'idea', color: '#a855f7' }],
}

const statusLegend = [
  { label: 'Published', color: '#22c55e' },
  { label: 'Scheduled', color: '#3b82f6' },
  { label: 'Draft', color: '#f59e0b' },
  { label: 'Idea', color: '#a855f7' },
]

function CalendarView() {
  const [viewDate, setViewDate] = useState(new Date())
  const today = new Date()

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const monthName = viewDate.toLocaleString('default', { month: 'long' })

  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let i = 1; i <= daysInMonth; i++) days.push(i)

  const isToday = (day) =>
    day && today.getFullYear() === year && today.getMonth() === month && today.getDate() === day

  const prev = () => setViewDate(new Date(year, month - 1, 1))
  const next = () => setViewDate(new Date(year, month + 1, 1))

  return (
    <div className="tab-view calendar-view">
      <div className="calendar-card liquid-glass">
        <div className="calendar-header">
          <button className="cal-nav" onClick={prev}><FiChevronLeft size={18} /></button>
          <span className="cal-title">{monthName} {year}</span>
          <button className="cal-nav" onClick={next}><FiChevronRight size={18} /></button>
        </div>
        <div className="cal-legend">
          {statusLegend.map(s => (
            <span key={s.label} className="legend-item">
              <span className="legend-dot" style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </div>
        <div className="cal-grid content-calendar">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="cal-weekday">{d}</div>
          ))}
          {days.map((day, i) => {
            const posts = day ? (scheduledPosts[day] || []) : []
            return (
              <div
                key={i}
                className={`cal-day ${day ? 'has-day' : ''} ${isToday(day) ? 'today' : ''} ${posts.length ? 'has-posts' : ''}`}
              >
                {day && <span className="cal-day-num">{day}</span>}
                {posts.map((p, j) => (
                  <div key={j} className="cal-post" style={{ borderLeftColor: p.color }}>
                    <span className="cal-post-title">{p.title}</span>
                    <span className="cal-post-status" style={{ color: p.color }}>{p.status}</span>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ExchangeView() {
  return (
    <div className="tab-view stats-view">
      <div className="stats-grid">
        {statCards.map((card, i) => (
          <div key={i} className="stat-card liquid-glass">
            <span className="stat-label">{card.label}</span>
            <span className="stat-value">{card.value}</span>
            {card.subtitle && <span className="stat-subtitle">{card.subtitle}</span>}
            <span className={`stat-change ${card.up ? 'up' : 'down'}`}>
              {card.up ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />}
              {card.change}
            </span>
          </div>
        ))}
      </div>
      <div className="stats-chart liquid-glass">
        <span className="stat-label">Weekly Activity</span>
        <div className="bar-chart">
          {barData.map((val, i) => (
            <div key={i} className="bar-col">
              <div className="bar" style={{ height: `${val}%` }} />
              <span className="bar-label">{barLabels[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MyPostsView() {
  return (
    <div className="tab-view posts-view">
      <div className="posts-grid">
        {mockPosts.map(post => (
          <div
            key={post.id}
            className="post-card liquid-glass"
            style={{ transform: `rotate(${post.rotation}deg)` }}
          >
            {post.popular && <span className="popular-badge">Popular</span>}
            <h3 className="post-title">{post.title}</h3>
            <p className="post-preview">{post.preview}</p>
            <div className="post-stats">
              <span><FiHeart size={14} /> {post.likes}</span>
              <span><FiMessageCircle size={14} /> {post.comments}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NotesView({ fontFamily }) {
  const [noteTitle, setNoteTitle] = useState('')
  const [noteContent, setNoteContent] = useState('')

  return (
    <div className="tab-view notes-view">
      <div className="notes-canvas liquid-glass">
        <input
          className="notes-title"
          placeholder="Untitled Note"
          value={noteTitle}
          onChange={e => setNoteTitle(e.target.value)}
          style={{ fontFamily }}
        />
        <textarea
          className="notes-textarea"
          placeholder="Start writing..."
          value={noteContent}
          onChange={e => setNoteContent(e.target.value)}
          style={{ fontFamily }}
          autoFocus
        />
      </div>
    </div>
  )
}

function IdeasView() {
  return (
    <div className="tab-view ideas-view">
      <div className="ideas-header">
        <span className="ideas-label">For You</span>
        <span className="ideas-label secondary">Trending</span>
      </div>
      <div className="ideas-grid">
        {mockIdeas.map(idea => (
          <div key={idea.id} className="idea-card liquid-glass">
            <div className="idea-author">
              <span className="idea-avatar">{idea.avatar}</span>
              <span className="idea-name">{idea.name}</span>
            </div>
            <p className="idea-snippet">{idea.snippet}</p>
            <div className="idea-stats">
              <span><FiHeart size={13} /> {idea.likes.toLocaleString()}</span>
              <span><FiMessageCircle size={13} /> {idea.comments}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function InspirationView() {
  return (
    <div className="tab-view inspiration-view">
      <div className="stocks-grid">
        {mockStocks.map(stock => (
          <div key={stock.ticker} className="stock-card liquid-glass">
            <div className="stock-header">
              <span className="stock-ticker">{stock.ticker}</span>
              <span className="stock-name">{stock.name}</span>
            </div>
            <div className="stock-price">${stock.price.toFixed(2)}</div>
            <div className={`stock-change ${stock.up ? 'up' : 'down'}`}>
              {stock.up ? <FiArrowUp size={13} /> : <FiArrowDown size={13} />}
              {stock.up ? '+' : ''}{stock.change.toFixed(2)} ({stock.up ? '+' : ''}{stock.pct.toFixed(2)}%)
            </div>
            <svg className="stock-trend" viewBox="0 0 70 30" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke={stock.up ? '#22c55e' : '#ef4444'}
                strokeWidth="2"
                points={stock.trend.map((v, i) => `${i * 10 + 5},${30 - (v / 80) * 28}`).join(' ')}
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}

const demoLinkedInPost = `Most people pick a lane.
Engineer or designer. Builder or creator. Tech or fashion.
I never could.
I spent years in consulting telling companies how to modernize — then went home and cut patterns by hand. The two worlds felt opposite. One was logic, the other intuition. One was systems, the other feel.
But the longer I built, the more I realized: the separation was the lie.
The best garment is a systems problem. The best software has aesthetic logic. The brands that last aren't just products — they're identities with architecture.
So I stopped apologizing for being both things.
Now I build a fashion house the way I'd build a platform. Code before cloth — validate digitally, produce physically, waste nothing. And I build software the way I'd design a collection — with a point of view, not just a feature list.
The world keeps asking you to specialize. To be legible. To fit a box.
I think the most interesting work lives in the gap between boxes.
What's the thing you do that people told you didn't make sense together?`

function getPrediction(text) {
  if (!text || text.endsWith('\n')) return null
  const words = text.trimEnd().toLowerCase().split(/\s+/)
  // Try 3-word, 2-word, then 1-word lookback
  for (let n = 3; n >= 1; n--) {
    const key = words.slice(-n).join(' ')
    if (predictions[key]) {
      return predictions[key][0]
    }
  }
  return null
}

function getWordHue(text) {
  const words = text.toLowerCase().split(/\s+/)
  let totalHue = 0
  let matches = 0
  for (const word of words) {
    for (const [key, hue] of Object.entries(moodWords)) {
      if (word.includes(key)) {
        totalHue += hue
        matches++
      }
    }
  }
  return matches > 0 ? totalHue / matches : null
}

function App() {
  const [promptIndex, setPromptIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('Create Business')
  const [listening, setListening] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [moreOpen, setMoreOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [placeholderText, setPlaceholderText] = useState('')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [orbHue, setOrbHue] = useState(0)
  const [orbSaturate, setOrbSaturate] = useState(1)
  const [docMode, setDocMode] = useState(false)
  const [activeFont, setActiveFont] = useState('Inter')
  const [prediction, setPrediction] = useState(null)
  const [darkMode, setDarkMode] = useState(false)
  const [aiDemo, setAiDemo] = useState(null) // null | 'thinking' | 'writing' | 'preview' | 'published'
  const [demoText, setDemoText] = useState('')
  const [userPrompt, setUserPrompt] = useState('')
  const keyRef = useRef(0)
  const profileRef = useRef(null)
  const hiddenInputRef = useRef(null)
  const typingAreaRef = useRef(null)
  const lastKeystrokeRef = useRef(Date.now())
  const typingSpeedRef = useRef(0)
  const backspaceHeldRef = useRef(false)
  const backspaceTimerRef = useRef(null)
  const backspaceCountRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPromptIndex(prev => (prev + 1) % prompts.length)
      keyRef.current += 1
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Sync dark mode to body
  useEffect(() => {
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const orbUrl = darkMode ? ORB_DARK : ORB_LIGHT

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setSettingsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Typewriter placeholder effect — only when input is empty
  useEffect(() => {
    if (inputValue) {
      setPlaceholderText('')
      return
    }

    const sentence = placeholders[placeholderIndex]
    let charIndex = 0
    let typing = true

    const tick = () => {
      if (typing) {
        charIndex++
        setPlaceholderText(sentence.slice(0, charIndex))
        if (charIndex < sentence.length) {
          timeout = setTimeout(tick, 50 + Math.random() * 40)
        } else {
          timeout = setTimeout(() => { typing = false; tick() }, 2000)
        }
      } else {
        charIndex--
        setPlaceholderText(sentence.slice(0, charIndex))
        if (charIndex > 0) {
          timeout = setTimeout(tick, 30)
        } else {
          setPlaceholderIndex(prev => (prev + 1) % placeholders.length)
        }
      }
    }

    let timeout = setTimeout(tick, 500)
    return () => clearTimeout(timeout)
  }, [inputValue, placeholderIndex])

  // Orb hue reacts to typing speed + word mood
  useEffect(() => {
    if (!inputValue) {
      setOrbHue(0)
      setOrbSaturate(1)
      return
    }

    // Typing speed — time since last keystroke
    const now = Date.now()
    const delta = now - lastKeystrokeRef.current
    lastKeystrokeRef.current = now

    // Smooth speed: fast typing (<100ms) = high intensity, slow (>500ms) = low
    const speed = Math.max(0, Math.min(1, 1 - (delta - 50) / 450))
    typingSpeedRef.current = typingSpeedRef.current * 0.7 + speed * 0.3

    // Word-based hue
    const wordHue = getWordHue(inputValue)

    // Blend: word mood drives the hue, speed drives saturation + adds drift
    const speedDrift = typingSpeedRef.current * 30
    const baseHue = wordHue !== null ? wordHue : (inputValue.length * 7) % 360
    setOrbHue(baseHue + speedDrift)
    setOrbSaturate(1 + typingSpeedRef.current * 1.5)
  }, [inputValue])

  // Update predictions when input changes
  useEffect(() => {
    if (inputValue && inputValue.endsWith(' ')) {
      setPrediction(getPrediction(inputValue))
    } else {
      setPrediction(null)
    }
  }, [inputValue])

  // Detect text overflow → switch to doc mode, revert when short again
  useEffect(() => {
    if (!inputValue) {
      setDocMode(false)
      return
    }
    const isLong = inputValue.length > 120 || inputValue.split('\n').length > 3
    setDocMode(isLong)
  }, [inputValue])

  // Keep hidden input focused so user can type anywhere
  useEffect(() => {
    const focusInput = (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return
      hiddenInputRef.current?.focus()
    }
    document.addEventListener('click', focusInput)
    hiddenInputRef.current?.focus()
    return () => document.removeEventListener('click', focusInput)
  }, [])

  // AI Demo animation sequence
  useEffect(() => {
    if (aiDemo !== 'thinking') return
    // Phase 1: Thinking for 2s, then start writing
    const t1 = setTimeout(() => {
      setAiDemo('writing')
      setDemoText('')
      // Phase 2: Typewriter the full post
      let charIndex = 0
      const typeInterval = setInterval(() => {
        charIndex += 2 + Math.floor(Math.random() * 3) // 2-4 chars at a time for speed
        if (charIndex >= demoLinkedInPost.length) {
          charIndex = demoLinkedInPost.length
          clearInterval(typeInterval)
          // After writing finishes, show preview
          setTimeout(() => setAiDemo('preview'), 800)
        }
        setDemoText(demoLinkedInPost.slice(0, charIndex))
      }, 16)
      return () => clearInterval(typeInterval)
    }, 2000)
    return () => clearTimeout(t1)
  }, [aiDemo])

  // Phase 3→4: preview → published after 2.5s
  useEffect(() => {
    if (aiDemo !== 'preview') return
    const t = setTimeout(() => setAiDemo('published'), 2500)
    return () => clearTimeout(t)
  }, [aiDemo])

  // Phase 4: published → reset after 3s
  useEffect(() => {
    if (aiDemo !== 'published') return
    const t = setTimeout(() => {
      setAiDemo(null)
      setDemoText('')
      setUserPrompt('')
      setInputValue('')
    }, 3500)
    return () => clearTimeout(t)
  }, [aiDemo])

  const fontFamily = fonts.find(f => f.label === activeFont)?.value || "'Inter', sans-serif"

  // Smart backspace: delete word chunks when held
  const deleteLastWord = (text) => {
    // Remove trailing spaces, then remove last word
    const trimmed = text.replace(/\s+$/, '')
    const lastSpace = trimmed.lastIndexOf(' ')
    return lastSpace === -1 ? '' : trimmed.slice(0, lastSpace + 1)
  }

  const handleSmartKeyDown = (e) => {
    // Tab to accept prediction
    if (e.key === 'Tab' && prediction) {
      e.preventDefault()
      setInputValue(prev => prev + prediction + ' ')
      setPrediction(null)
      return
    }

    // Enter to trigger AI demo (non-doc, short text)
    if (e.key === 'Enter' && !e.shiftKey && inputValue.trim() && inputValue.length <= 120 && !docMode && !aiDemo) {
      e.preventDefault()
      setUserPrompt(inputValue.trim())
      setInputValue('')
      setAiDemo('thinking')
      return
    }

    // Smart backspace — held down = delete words
    if (e.key === 'Backspace') {
      backspaceCountRef.current++

      // After 3 rapid backspaces, switch to word-chunk deletion
      if (backspaceCountRef.current >= 4 && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        setInputValue(prev => deleteLastWord(prev))
      }

      // Reset count after pause
      clearTimeout(backspaceTimerRef.current)
      backspaceTimerRef.current = setTimeout(() => {
        backspaceCountRef.current = 0
      }, 200)
    }
  }

  const toggleMic = () => {
    setListening(prev => !prev)
  }

  return (
    <div className={`dashboard ${inputValue ? 'focus-mode' : ''} ${docMode ? 'doc-mode' : ''} ${activeTab !== 'Create Business' ? 'header-toolbar' : ''} ${aiDemo ? 'ai-demo-active' : ''} ${aiDemo ? `ai-${aiDemo}` : ''}`}>
      <div className="bg-glow" />
      <div className="brand">
        {activeTab !== 'Create Business' ? (
          <div className="brand-orb">
            <DotLottieReact
              src={orbUrl}
              loop
              autoplay
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        ) : (
          <>
            <span className="brand-text">Wonder</span>
            <span className="brand-dots">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </span>
          </>
        )}
      </div>

      {/* Profile icon - top right with settings dropdown */}
      <div className="profile-wrapper" ref={profileRef}>
        <button
          className="profile-icon"
          onClick={() => setSettingsOpen(prev => !prev)}
          title="Profile"
        >
          <img
            src="https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=100&h=100&fit=crop&crop=face"
            alt="Profile"
            className="profile-avatar"
          />
        </button>
        {settingsOpen && (
          <div className="profile-dropdown liquid-glass">
            <a
              href="https://www.linkedin.com/in/YOUR-PROFILE"
              target="_blank"
              rel="noopener noreferrer"
              className="dropdown-item"
            >
              <FiUser size={16} />
              LinkedIn Profile
            </a>
            <button
              className="dropdown-item"
              onClick={() => { setDarkMode(prev => !prev); setSettingsOpen(false) }}
            >
              {darkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
            <button
              className="dropdown-item"
              onClick={() => { setActiveTab('Settings'); setSettingsOpen(false) }}
            >
              <FiSettings size={16} />
              Settings
            </button>
          </div>
        )}
      </div>

      {/* Vignette overlay — only in Create Business focus mode */}
      {activeTab === 'Create Business' && <div className="vignette" />}

      {/* === Create Business View === */}
      {activeTab === 'Create Business' && (
        <>
          {/* Rotating prompt text */}
          <p className="prompt-text" key={keyRef.current}>
            {prompts[promptIndex]}
          </p>

          {/* Lottie orb */}
          <div
            className="orb-container"
            style={{
              filter: inputValue
                ? `hue-rotate(${orbHue}deg) saturate(${orbSaturate}) brightness(1.05)`
                : 'none',
            }}
          >
            <DotLottieReact
              src={orbUrl}
              loop
              autoplay
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </>
      )}

      {/* Toolbar */}
      <div className={`toolbar liquid-glass ${moreOpen ? 'expanded' : ''}`}>
        {tabs.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`toolbar-item ${activeTab === label ? 'active' : ''}`}
            onClick={() => setActiveTab(label)}
          >
            <Icon style={{ marginRight: 6, verticalAlign: -2, fontSize: '1rem' }} />
            {label}
          </button>
        ))}

        {/* Extra items that expand inline */}
        <div className={`toolbar-extra ${moreOpen ? 'open' : ''}`}>
          {moreTabs.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`toolbar-item ${activeTab === label ? 'active' : ''}`}
              onClick={() => setActiveTab(label)}
            >
              <Icon style={{ marginRight: 6, verticalAlign: -2, fontSize: '1rem' }} />
              {label}
            </button>
          ))}
        </div>

        {/* Toggle + / x */}
        <button
          className={`toolbar-item more-toggle ${moreOpen ? 'rotated' : ''}`}
          onClick={() => setMoreOpen(prev => !prev)}
        >
          <FiPlus size={16} />
        </button>
      </div>

      {/* Font picker — only in Create Business focus mode */}
      {activeTab === 'Create Business' && (
        <div className={`font-picker ${inputValue ? 'visible' : ''}`}>
          {fonts.map(({ label, value }) => (
            <button
              key={label}
              className={`font-option ${activeFont === label ? 'active' : ''}`}
              style={{ fontFamily: value }}
              onClick={() => setActiveFont(label)}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Inline typing area — Create Business only */}
      {activeTab === 'Create Business' && (
        <div className="typing-area" ref={typingAreaRef} style={{ fontFamily }}>
          <span className="typed-text">
            {inputValue ? (
              <>
                {inputValue}
                {prediction && <span className="prediction-text">{prediction}</span>}
                <span className="cursor-blink">|</span>
                {prediction && <span className="tab-hint">Tab</span>}
              </>
            ) : (
              <span className="placeholder-text">{placeholderText}<span className="cursor-blink">|</span></span>
            )}
          </span>
        </div>
      )}

      {/* Doc mode: scrollable text editor on the right — Create Business only */}
      {activeTab === 'Create Business' && docMode && (
        <div className="doc-editor">
          <textarea
            ref={hiddenInputRef}
            className="doc-textarea"
            style={{ fontFamily }}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleSmartKeyDown}
            autoFocus
          />
        </div>
      )}

      {/* Hidden input to capture keystrokes (non-doc mode) — Create Business only */}
      {activeTab === 'Create Business' && !docMode && (
        <textarea
          ref={hiddenInputRef}
          className="hidden-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleSmartKeyDown}
          autoFocus
        />
      )}

      {/* === Other Tab Views === */}
      {activeTab === 'Calendar' && <CalendarView />}
      {activeTab === 'Exchange' && <ExchangeView />}
      {activeTab === 'Hire Human' && <MyPostsView />}
      {activeTab === 'Notes' && <NotesView fontFamily={fontFamily} />}
      {activeTab === 'Ideas' && <IdeasView />}
      {activeTab === 'Inspiration' && <InspirationView />}

      {/* AI Demo Overlay */}
      {aiDemo && (
        <div className="ai-demo-overlay">
          {/* Phase 1: Thinking */}
          {aiDemo === 'thinking' && (
            <div className="demo-thinking">
              <div className="demo-prompt-echo">"{userPrompt}"</div>
              <div className="demo-status">
                <span className="demo-status-dot" />
                <span className="demo-status-dot" />
                <span className="demo-status-dot" />
                <span className="demo-status-text">Redact AI is writing your post</span>
              </div>
            </div>
          )}

          {/* Phase 2: Writing — typewriter into a doc */}
          {aiDemo === 'writing' && (
            <div className="demo-writing">
              <div className="demo-doc liquid-glass">
                <div className="demo-doc-header">
                  <span className="demo-doc-badge">Draft</span>
                  <span className="demo-doc-from">From: "{userPrompt}"</span>
                </div>
                <div className="demo-doc-body" style={{ fontFamily }}>
                  {demoText}
                  <span className="cursor-blink">|</span>
                </div>
              </div>
            </div>
          )}

          {/* Phase 3: LinkedIn Preview Card */}
          {aiDemo === 'preview' && (
            <div className="demo-preview">
              <div className="demo-status-bar">
                <FiSend size={14} />
                <span>Publishing to LinkedIn...</span>
              </div>
              <div className="demo-linkedin-card liquid-glass">
                <div className="demo-li-header">
                  <img
                    src="https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=100&h=100&fit=crop&crop=face"
                    alt="Profile"
                    className="demo-li-avatar"
                  />
                  <div className="demo-li-meta">
                    <span className="demo-li-name">Loho Kur</span>
                    <span className="demo-li-title">Builder & Creator</span>
                    <span className="demo-li-time">Just now</span>
                  </div>
                </div>
                <div className="demo-li-body">
                  {demoLinkedInPost}
                </div>
                <div className="demo-li-engagement">
                  <span><FiHeart size={14} /> 0</span>
                  <span><FiMessageCircle size={14} /> 0 comments</span>
                </div>
              </div>
            </div>
          )}

          {/* Phase 4: Published Success */}
          {aiDemo === 'published' && (
            <div className="demo-published">
              <div className="demo-success-circle">
                <FiCheck size={40} strokeWidth={3} />
              </div>
              <span className="demo-success-text">Published to LinkedIn</span>
              <span className="demo-success-sub">Your post is live</span>
            </div>
          )}
        </div>
      )}

      {/* Mic button */}
      <button
        className={`mic-float ${listening ? 'listening' : ''}`}
        onClick={toggleMic}
        title={listening ? 'Stop listening' : 'Start listening'}
      >
        {listening ? <FiMicOff size={18} color="#1a1a2e" /> : <FiMic size={18} color="#1a1a2e" />}
      </button>
    </div>
  )
}

export default App
