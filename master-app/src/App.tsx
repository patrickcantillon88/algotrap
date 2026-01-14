import './App.css'

function App() {
  // Starter Activities - Quick warm-ups linking to familiar apps
  const starters = [
    {
      id: 'tiktok-scroll',
      title: 'The Scroll Test',
      subtitle: '30 seconds',
      description: 'How long can you resist? See how apps keep you scrolling.',
      path: '/starters/scroll-test/',
      color: '#00f2ea',
      icon: '📱'
    },
    {
      id: 'for-you-reveal',
      title: 'For You Reveal',
      subtitle: '1 minute',
      description: 'What does the app already know about YOU?',
      path: '/starters/for-you/',
      color: '#fe2c55',
      icon: '🔮'
    },
    {
      id: 'ad-detective',
      title: 'Ad Detective',
      subtitle: '2 minutes',
      description: 'Why did that ad appear? Let\'s investigate!',
      path: '/starters/ad-detective/',
      color: '#22c55e',
      icon: '🔍'
    },
    {
      id: 'cookie-clicker',
      title: 'Cookie Consent',
      subtitle: '1 minute',
      description: 'How many times do you click "Accept"? Track your trail!',
      path: '/starters/cookie-clicker/',
      color: '#f59e0b',
      icon: '🍪'
    }
  ];

  // Main Activities - The core learning experiences
  const mainApps = [
    {
      id: 'lks2',
      title: 'Year 3',
      subtitle: 'The Sorting Robot',
      description: 'Learn how algorithms sort and rank content.',
      path: '/lks2/',
      color: '#6366f1',
      icon: '🤖'
    },
    {
      id: 'y5',
      title: 'Year 4',
      subtitle: 'The Slot Machine',
      description: 'Explore the attention economy and persuasive design.',
      path: '/y5/',
      color: '#ec4899',
      icon: '🎰'
    },
    {
      id: 'y6-v2',
      title: 'Year 5',
      subtitle: 'Peer Experience',
      description: 'Updated simulation with new peer interaction features.',
      path: '/y6-v2/',
      color: '#f59e0b',
      icon: '👥'
    },
    {
      id: 'y6-original',
      title: 'Year 6 (Original)',
      subtitle: 'The Algorithm',
      description: 'The original surveillance and data tracking experience.',
      path: '/y6-original/',
      color: '#10b981',
      icon: '👁️'
    }
  ];

  // Extension Activities - Independent games
  const extensions = [
    {
      id: 'data-defense',
      title: 'Data Defense',
      subtitle: 'Tower Defense',
      description: 'Protect your Identity Core from trackers and spies.',
      path: '/data-defense/',
      color: '#6366f1',
      icon: '🛡️'
    },
    {
      id: 'engagement-engineer',
      title: 'The Feed',
      subtitle: 'Engagement Sim',
      description: 'Keep the hungry pet algorithm fed with swipes.',
      path: '/engagement-engineer/',
      color: '#ef4444',
      icon: '🦖'
    },
    {
      id: 'echo-chamber',
      title: 'Echo Breaker',
      subtitle: 'Physics Puzzle',
      description: 'Pop the bubble of agreement with new ideas.',
      path: '/echo-chamber/',
      color: '#f59e0b',
      icon: '🫧'
    },
    {
      id: 'profile-builder',
      title: 'Profile Builder',
      subtitle: 'Data Puzzle',
      description: 'See how apps build a picture of you from tiny clues.',
      path: '/starters/for-you/',
      color: '#8b5cf6',
      icon: '🧩'
    }
  ];

  const handleLaunch = (path: string) => {
    window.location.href = path;
  };

  // Reusable card component
  const AppCard = ({ app, actionLabel }: { app: typeof starters[0], actionLabel: string }) => (
    <div
      onClick={() => handleLaunch(app.path)}
      style={{
        background: '#1a1a1a',
        borderRadius: '16px',
        padding: '1.5rem',
        cursor: 'pointer',
        border: '1px solid #333',
        transition: 'all 0.2s ease',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        textAlign: 'left',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = app.color;
        e.currentTarget.style.boxShadow = `0 8px 24px -8px ${app.color}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = '#333';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{
        fontSize: '2.5rem',
        background: `${app.color}20`,
        width: '64px',
        height: '64px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {app.icon}
      </div>

      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.2rem', color: '#fff' }}>
          {app.title}
        </h2>
        <h3 style={{ fontSize: '0.9rem', color: app.color, marginBottom: '0.4rem', fontWeight: 500 }}>
          {app.subtitle}
        </h3>
        <p style={{ color: '#aaa', fontSize: '0.85rem', lineHeight: 1.4 }}>
          {app.description}
        </p>
      </div>

      <div style={{
        marginTop: 'auto',
        paddingTop: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: app.color,
        fontWeight: 600,
        fontSize: '0.85rem'
      }}>
        {actionLabel} <span>→</span>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', padding: '2rem' }}>
      <header style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Algorithmic Trap
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#888' }}>
          Teacher Hub • 3-Stage Learning Journey
        </p>
      </header>

      {/* Stage Indicator */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: '#22c55e20', border: '1px solid #22c55e', padding: '0.5rem 1rem', borderRadius: '999px', color: '#22c55e', fontSize: '0.8rem', fontWeight: 600 }}>
          1. Starter
        </div>
        <div style={{ color: '#666' }}>→</div>
        <div style={{ background: '#6366f120', border: '1px solid #6366f1', padding: '0.5rem 1rem', borderRadius: '999px', color: '#6366f1', fontSize: '0.8rem', fontWeight: 600 }}>
          2. Main Activity
        </div>
        <div style={{ color: '#666' }}>→</div>
        <div style={{ background: '#f59e0b20', border: '1px solid #f59e0b', padding: '0.5rem 1rem', borderRadius: '999px', color: '#f59e0b', fontSize: '0.8rem', fontWeight: 600 }}>
          3. Extension
        </div>
      </div>

      {/* STARTER ACTIVITIES */}
      <section style={{ width: '100%', maxWidth: '1100px' }}>
        <header style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: '#22c55e', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: '#22c55e', color: '#000', width: '28px', height: '28px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 700 }}>1</span>
            Starter Activities
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#888' }}>
            Quick warm-ups to hook students and connect to apps they know
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem'
        }}>
          {starters.map((app) => (
            <AppCard key={app.id} app={app} actionLabel="Start Warm-Up" />
          ))}
        </div>
      </section>

      {/* MAIN ACTIVITIES */}
      <section style={{ width: '100%', maxWidth: '1100px' }}>
        <header style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: '#6366f1', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: '#6366f1', color: '#fff', width: '28px', height: '28px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 700 }}>2</span>
            Main Activities
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#888' }}>
            Choose the version appropriate for your year group
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem'
        }}>
          {mainApps.map((app) => (
            <AppCard key={app.id} app={app} actionLabel="Launch Activity" />
          ))}
        </div>
      </section>

      {/* EXTENSION ACTIVITIES */}
      <section style={{ width: '100%', maxWidth: '1100px' }}>
        <header style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: '#f59e0b', color: '#000', width: '28px', height: '28px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 700 }}>3</span>
            Extension Activities
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#888' }}>
            Independent games to reinforce key concepts
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem'
        }}>
          {extensions.map((app) => (
            <AppCard key={app.id} app={app} actionLabel="Play Game" />
          ))}
        </div>
      </section>

      <footer style={{ marginTop: '2rem', color: '#666', fontSize: '0.85rem' }}>
        © 2026 Algorithmic Trap Project • Feedback Implementation
      </footer>
    </div>
  )
}

export default App
