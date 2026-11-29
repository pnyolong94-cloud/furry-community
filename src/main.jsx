import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  const [dark, setDark] = React.useState(true)

  return (
    <main className={dark ? 'app dark' : 'app light'}>
      <header>
        <div className="brand">
          <div className="logo">F</div>
          <div>
            <h2>Furry Community</h2>
            <small>Connect • Chat • Share</small>
          </div>
        </div>
        <button onClick={() => setDark(!dark)}>
          {dark ? '☀️' : '🌙'}
        </button>
      </header>

      <section className="welcome">
        <div className="avatar">🐾</div>
        <h1>Welcome to the community!</h1>
        <p>Tempat ngobrol, berbagi gambar, dan berteman.</p>
        <button className="primary">Mulai bergabung</button>
      </section>

      <section className="chat">
        <div className="chat-title">
          <span>💬 Community Chat</span>
          <span className="online">● Online</span>
        </div>
        <div className="empty">
          <div>🐾</div>
          <h3>Belum ada pesan</h3>
          <p>Jadilah yang pertama memulai percakapan!</p>
        </div>
        <div className="message-input">
          <input placeholder="Login untuk mulai mengobrol..." disabled />
          <button disabled>➤</button>
        </div>
      </section>

      <footer>Furry Community © 2026</footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
