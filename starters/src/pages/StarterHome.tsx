import { Link } from 'react-router-dom';

export default function StarterHome() {
    const starters = [
        {
            id: 'scroll-test',
            title: 'The Scroll Test',
            time: '30 seconds',
            description: 'How long can you resist? See how apps keep you scrolling.',
            path: '/scroll-test',
            color: '#00f2ea',
            icon: '📱'
        },
        {
            id: 'for-you',
            title: 'For You Reveal',
            time: '1 minute',
            description: 'What does the app already know about YOU?',
            path: '/for-you',
            color: '#fe2c55',
            icon: '🔮'
        },
        {
            id: 'ad-detective',
            title: 'Ad Detective',
            time: '2 minutes',
            description: "Why did that ad appear? Let's investigate!",
            path: '/ad-detective',
            color: '#22c55e',
            icon: '🔍'
        },
        {
            id: 'cookie-clicker',
            title: 'Cookie Consent',
            time: '1 minute',
            description: 'How many times do you click "Accept"? Track your trail!',
            path: '/cookie-clicker',
            color: '#f59e0b',
            icon: '🍪'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-900 p-8">
            <a href="/" className="text-slate-500 hover:text-white text-sm mb-8 inline-flex items-center gap-2">
                ← Back to Teacher Hub
            </a>

            <header className="text-center mb-12">
                <h1 className="text-4xl font-black mb-2 text-green-400">Starter Activities</h1>
                <p className="text-slate-400 text-lg">Quick warm-ups to get students thinking</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {starters.map((starter) => (
                    <Link
                        key={starter.id}
                        to={starter.path}
                        className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-green-500 transition-all hover:-translate-y-1 no-underline"
                    >
                        <div
                            className="text-5xl mb-4 w-20 h-20 rounded-xl flex items-center justify-center"
                            style={{ background: `${starter.color}20` }}
                        >
                            {starter.icon}
                        </div>
                        <h2 className="text-xl font-bold text-white mb-1">{starter.title}</h2>
                        <p className="text-sm font-medium mb-2" style={{ color: starter.color }}>{starter.time}</p>
                        <p className="text-slate-400 text-sm">{starter.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
