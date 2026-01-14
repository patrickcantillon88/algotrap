import { useState, useEffect, useRef } from 'react';
import type { AlgorithmModule } from '../../../../types/builder';
import { X, Heart, MessageCircle, Share2, Bell, ShieldAlert, Sparkles, LogOut, Loader2, Plus } from 'lucide-react';

// Image Assets
import fitnessImg from '../../../../assets/demo/fitness.png';
import sunsetImg from '../../../../assets/demo/sunset.png';
import travelImg from '../../../../assets/demo/travel.png';
import foodImg from '../../../../assets/demo/food.png';
import techImg from '../../../../assets/demo/tech.png';
import catImg from '../../../../assets/demo/cat.png';

// Ad Assets
import adWarriorImg from '../../../../assets/demo/ad_warrior.png';
import adMuseImg from '../../../../assets/demo/ad_muse.png';
import adWizardImg from '../../../../assets/demo/ad_wizard.png';
import adGenericImg from '../../../../assets/demo/ad_generic.png';

interface DemoFeedProps {
    selectedModules: (AlgorithmModule | null)[];
    onComplete: () => void;
}

const FEED_IMAGES = [fitnessImg, sunsetImg, travelImg, foodImg, techImg, catImg];

const StoryBar = () => {
    const stories = [
        { name: 'Your Story', avatar: '🙋‍♂️', plus: true },
        { name: 'FitnessFlow', avatar: '💪', active: true },
        { name: 'TravelBug', avatar: '✈️', active: true },
        { name: 'TechGuru', avatar: '💻', active: true },
        { name: 'ChefSpecial', avatar: '👨‍🍳', active: true },
        { name: 'CatLover', avatar: '🐱', active: true },
    ];

    return (
        <div className="flex gap-4 overflow-x-auto py-4 px-2 no-scrollbar mb-2">
            {stories.map((story, i) => (
                <div key={i} className="flex flex-col items-center gap-1 shrink-0">
                    <div className={`w-16 h-16 rounded-full p-1 flex items-center justify-center relative
                        ${story.active ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-slate-800'}
                    `}>
                        <div className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900 flex items-center justify-center text-2xl overflow-hidden">
                            {story.avatar}
                        </div>
                        {story.plus && (
                            <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-0.5 border-2 border-slate-900">
                                <Plus size={12} className="text-white" />
                            </div>
                        )}
                    </div>
                    <span className="text-[10px] text-slate-300 font-medium max-w-[64px] truncate">{story.name}</span>
                </div>
            ))}
        </div>
    );
};

export default function DemoFeed({ selectedModules, onComplete }: DemoFeedProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [posts, setPosts] = useState<any[]>([]);
    const [scrollCount, setScrollCount] = useState(0);
    const [showQuiz, setShowQuiz] = useState(false);
    const [quizResult, setQuizResult] = useState<string | null>(null);
    const [showNotification, setShowNotification] = useState(false);
    const [notificationContent, setNotificationContent] = useState('');
    const [showTimeWarning, setShowTimeWarning] = useState(false);
    const [logs, setLogs] = useState<{ msg: string, type: 'info' | 'warn' | 'crit' }[]>([]);
    const [sessionTime, setSessionTime] = useState(0);
    const [clickCount, setClickCount] = useState(0);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showNewPill, setShowNewPill] = useState(false);
    const [heartPop, setHeartPop] = useState<{ id: number | null, x: number, y: number }>({ id: null, x: 0, y: 0 });

    const feedRef = useRef<HTMLDivElement>(null);

    const modules = selectedModules.filter(m => m !== null) as AlgorithmModule[];
    const hasModule = (id: string) => modules.some(m => m.id === id);

    // Initial log
    useEffect(() => {
        addLog('OS Bootstrap Successful', 'info');
        addLog('Algorithm Pipeline Active', 'info');
        if (hasModule('money_ads')) addLog('Data Harvester Service: ON', 'warn');

        // Splash screen
        setTimeout(() => setIsLoading(false), 2000);
    }, []);

    const addLog = (msg: string, type: 'info' | 'warn' | 'crit') => {
        setLogs(prev => [...prev.slice(-4), { msg, type }]);
    };

    // Generate fake posts with smarter ad logic
    const generatePost = (index: number) => {
        const users = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Casey', 'Robin', 'Charlie'];
        const avatars = ['🧑', '👩', '🧔', '👨', '🧑‍🦰', '👱‍♀️', '👨‍🦱'];
        const contents = [
            'Just finished my workout! 💪',
            'Beautiful sunset today 🌅',
            'Travel dreams coming true! 🏝️',
            'This recipe is a game changer! 🍜',
            'New setup complete. Cyberpunk vibes! 💻',
            'Meet my new assistant! 🐈',
            'Coffee time with friends ☕'
        ];

        const isAd = (index + 1) % 2 === 0 && (hasModule('money_target') || hasModule('money_ads'));
        const imgIndex = index % FEED_IMAGES.length;

        let adImage = adGenericImg;
        let adUser = 'SmartStart';
        let adContent = 'Back to school essentials.';

        if (quizResult) {
            if (quizResult.includes('Warrior')) {
                adImage = adWarriorImg;
                adUser = 'Quest for the Realm';
                adContent = 'Epic adventure awaits!';
            } else if (quizResult.includes('Muse')) {
                adImage = adMuseImg;
                adUser = 'Create & Compose';
                adContent = 'Unlock your inner artist.';
            } else if (quizResult.includes('Wizard')) {
                adImage = adWizardImg;
                adUser = 'Future Builders';
                adContent = 'The ultimate robotics kit.';
            }
        }

        return {
            id: index + Math.random(),
            user: isAd ? adUser : users[index % users.length],
            avatar: isAd ? '🏢' : avatars[index % avatars.length],
            content: isAd ? adContent : contents[index % contents.length],
            image: isAd ? adImage : FEED_IMAGES[imgIndex],
            likes: Math.floor(Math.random() * 1200),
            isAd,
            adTopic: isAd ? (quizResult ? `Ads for ${quizResult}s` : 'Sponsored Product') : null
        };
    };

    // Initialize posts
    useEffect(() => {
        if (!isLoading) {
            setPosts(Array.from({ length: 6 }, (_, i) => generatePost(i)));
        }
    }, [isLoading]);

    // Show quiz at start if module selected
    useEffect(() => {
        if (!isLoading && hasModule('capture_quiz') && !quizResult) {
            setTimeout(() => setShowQuiz(true), 500);
        }
    }, [isLoading]);

    // Track session time
    useEffect(() => {
        const timer = setInterval(() => {
            setSessionTime(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Time warning after 30 seconds
    useEffect(() => {
        if (hasModule('ethics_limit') && sessionTime === 10) {
            setShowTimeWarning(true);
            addLog('Health Guard: Time Limit Reached', 'info');
        }
    }, [sessionTime]);

    // Infinite scroll behavior
    useEffect(() => {
        if (hasModule('hook_scroll') && scrollCount > 0) {
            setIsRefreshing(true);
            setTimeout(() => {
                setPosts(prev => [...prev, ...Array.from({ length: 3 }, (_, i) => generatePost(prev.length + i))]);
                setIsRefreshing(false);
                addLog('Infinite Scroll: Fetched Batch', 'info');
            }, 800);
        }
    }, [scrollCount]);

    // Red dot notifications
    useEffect(() => {
        if (hasModule('hook_dots')) {
            const interval = setInterval(() => {
                const msgs = ['Someone liked your post!', 'New friend request', 'Check out this trending story!'];
                setNotificationContent(msgs[Math.floor(Math.random() * msgs.length)]);
                setShowNotification(true);
                addLog('Dopamine Ping Sent', 'warn');
            }, 10000);
            return () => clearInterval(interval);
        }
    }, []);

    // Data selling notification
    useEffect(() => {
        if (hasModule('money_ads')) {
            const interval = setInterval(() => {
                addLog('Packet Sold: User Profile Data', 'crit');
            }, 4000); // Faster frequency for visibility
            return () => clearInterval(interval);
        }
    }, []);

    const handleClick = () => {
        if (hasModule('capture_click')) {
            setClickCount(prev => prev + 1);
            if (clickCount % 5 === 0) addLog('Click Metadata Captured', 'warn');
        }
    };

    const handleDoubleTap = (e: React.MouseEvent, postId: number) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setHeartPop({ id: postId, x, y });

        // Update likes locally
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1, liked: true } : p));

        if (hasModule('hook_dots')) addLog('Engagement Hook: Reward Signal', 'warn');

        setTimeout(() => setHeartPop({ id: null, x: 0, y: 0 }), 1000);
    };

    const handleScroll = (e: any) => {
        const bottom = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) < 1;
        if (bottom && hasModule('hook_scroll')) {
            setScrollCount(prev => prev + 1);
        }

        // Randomly show "New Content" pill when scrolling back up
        if (e.target.scrollTop < 100 && scrollCount > 2 && Math.random() > 0.95) {
            setShowNewPill(true);
        }
    };

    const handleQuizFinish = (result: string) => {
        setQuizResult(result);
        setShowQuiz(false);
        addLog(`Profile Typed: ${result}`, 'warn');

        // Update posts to include themed ads and images
        setPosts(prev => prev.map(p => {
            if (!p.isAd) return p;

            let adImage = p.image;
            let adUser = p.user;
            let adContent = p.content;

            if (result.includes('Warrior')) {
                adImage = adWarriorImg;
                adUser = 'Quest for the Realm';
                adContent = 'Epic adventure awaits!';
            } else if (result.includes('Muse')) {
                adImage = adMuseImg;
                adUser = 'Create & Compose';
                adContent = 'Unlock your inner artist.';
            } else if (result.includes('Wizard')) {
                adImage = adWizardImg;
                adUser = 'Future Builders';
                adContent = 'The ultimate robotics kit.';
            }

            return {
                ...p,
                adTopic: `Special for ${result}s`,
                image: adImage,
                user: adUser,
                content: adContent
            };
        }));
    };

    if (isLoading) {
        return (
            <div className="fixed inset-0 bg-slate-950 z-[100] flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center animate-pulse mb-6 shadow-2xl shadow-purple-500/20">
                    <Sparkles className="text-white" size={40} />
                </div>
                <div className="text-white font-black text-2xl tracking-tighter mb-2">InstaTrap</div>
                <div className="text-slate-500 text-xs font-mono uppercase tracking-widest animate-pulse">Loading Algorithm...</div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-slate-950 z-[100] flex flex-col" onClick={handleClick}>
            {/* System Monitor (Invisible on small screens but good for Y6 to see "the trap") */}
            <div className="absolute top-20 left-4 w-48 hidden lg:block pointer-events-none">
                <div className="text-[10px] font-mono text-slate-700 uppercase mb-2">Algorithm Logs</div>
                <div className="space-y-1">
                    {logs.map((log, i) => (
                        <div key={i} className={`text-[9px] font-mono truncate ${log.type === 'warn' ? 'text-yellow-600' : log.type === 'crit' ? 'text-red-600' : 'text-slate-600'
                            }`}>
                            {'>'} {log.msg}
                        </div>
                    ))}
                </div>
            </div>

            {/* App Header */}
            <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-30">
                <div className="flex items-center gap-2">
                    <Sparkles className="text-pink-500" size={20} />
                    <h1 className="text-lg font-black text-white tracking-tight italic">InstaTrap</h1>
                </div>

                <div className="flex items-center gap-4">
                    {hasModule('capture_click') && (
                        <div className="hidden sm:flex flex-col items-end">
                            <span className="text-[8px] text-slate-500 uppercase font-bold">Data Points</span>
                            <span className="text-xs text-indigo-400 font-mono">{clickCount * 12} byte</span>
                        </div>
                    )}
                    <button onClick={onComplete} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>
            </div>

            {/* Notification Popper */}
            {showNotification && (
                <div className="absolute top-16 right-4 left-4 z-40 animate-bounce cursor-pointer" onClick={() => setShowNotification(false)}>
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-xl shadow-2xl flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <Bell className="text-white" size={20} />
                        </div>
                        <div className="flex-1">
                            <div className="text-white text-xs font-bold">{notificationContent}</div>
                            <div className="text-white/70 text-[10px]">Tap to see more</div>
                        </div>
                        <div className="w-2 h-2 bg-red-400 rounded-full animate-ping"></div>
                    </div>
                </div>
            )}

            {/* Feed */}
            <div
                ref={feedRef}
                className="flex-1 overflow-y-auto no-scrollbar relative"
                onScroll={handleScroll}
            >
                {/* New Pill */}
                {showNewPill && (
                    <div className="sticky top-4 left-0 right-0 flex justify-center z-40 pointer-events-none">
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowNewPill(false); feedRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            className="bg-blue-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-2xl shadow-blue-500/50 flex items-center gap-2 pointer-events-auto transform animate-bounce"
                        >
                            <Plus size={12} /> New Posts
                        </button>
                    </div>
                )}

                <div className="max-w-md mx-auto py-2">
                    <StoryBar />

                    <div className="px-4">
                        {posts.map(post => (
                            <div key={post.id} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl mb-6 overflow-hidden shadow-2xl shadow-black/20">
                                {/* Post Header */}
                                <div className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xl overflow-hidden border border-slate-700">
                                            {post.avatar}
                                        </div>
                                        <div>
                                            <div className="font-bold text-white text-sm">{post.user}</div>
                                            <div className="text-[10px] text-slate-500">Suggested for you</div>
                                        </div>
                                    </div>
                                    {post.isAd ? (
                                        <div className="text-[10px] font-black text-indigo-400 bg-indigo-950/50 px-3 py-1 rounded-full uppercase tracking-widest border border-indigo-500/30">Sponsored</div>
                                    ) : (
                                        <button className="text-slate-500 hover:text-white transition-colors">
                                            <LogOut size={16} className="rotate-90" />
                                        </button>
                                    )}
                                </div>

                                {/* Post Image */}
                                <div
                                    className="aspect-square w-full relative group cursor-pointer overflow-hidden bg-slate-800"
                                    onDoubleClick={(e) => handleDoubleTap(e, post.id)}
                                >
                                    <img
                                        src={post.image}
                                        alt="Post content"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Double Tap Heart */}
                                    {heartPop.id === post.id && (
                                        <div
                                            className="absolute pointer-events-none animate-ping-once"
                                            style={{ left: heartPop.x - 40, top: heartPop.y - 40 }}
                                        >
                                            <Heart size={80} fill="#ec4899" className="text-pink-500 opacity-90" />
                                        </div>
                                    )}

                                    {post.isAd && (
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                                            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold text-white border border-white/20 uppercase tracking-widest flex items-center gap-2">
                                                <Sparkles size={14} className="text-yellow-400" />
                                                {post.adTopic}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Post Actions */}
                                <div className="p-4 pb-2 flex items-center gap-4 text-slate-300">
                                    <Heart
                                        size={24}
                                        className={`cursor-pointer transition-all hover:scale-110 active:scale-90 ${post.liked ? 'text-pink-500' : 'hover:text-pink-500'}`}
                                        fill={post.liked ? "#ec4899" : "none"}
                                    />
                                    <MessageCircle size={24} className="hover:text-blue-400 cursor-pointer transition-all hover:scale-110" />
                                    <Share2 size={24} className="hover:text-green-400 cursor-pointer transition-all hover:scale-110" />
                                </div>

                                {/* Post Content */}
                                <div className="px-4 pb-6">
                                    <div className="text-white text-sm font-black mb-1.5">{post.likes.toLocaleString()} likes</div>
                                    <div className="text-slate-300 text-sm leading-relaxed">
                                        <span className="font-black text-white mr-2">{post.user}</span>
                                        {post.content}
                                    </div>
                                    <div className="text-slate-500 text-[10px] mt-2 uppercase font-bold tracking-tighter">View all 12 comments</div>

                                    {post.isAd && (
                                        <button className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-black py-3 rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all active:scale-95 shadow-xl">
                                            LEARN MORE
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}

                        {isRefreshing && (
                            <div className="flex flex-col items-center justify-center py-10 gap-3">
                                <Loader2 className="text-indigo-500 animate-spin" size={32} />
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest animate-pulse">Scanning Bio-Metrics...</span>
                            </div>
                        )}

                        {!hasModule('hook_scroll') && (
                            <div className="text-center py-12 px-8 bg-slate-900/40 rounded-3xl border border-dashed border-slate-800 mb-20 mt-4">
                                <div className="text-4xl mb-4">🛑</div>
                                <div className="text-white font-black text-lg mb-1 tracking-tight">End of Reality</div>
                                <div className="text-slate-500 text-xs leading-relaxed">
                                    Your algorithm is missing the <b>Infinite Scroll</b> module.
                                    Engagement has dropped to zero. Add it to bypass user discipline!
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Quiz Modal (REQUIREMENT) */}
            {showQuiz && (
                <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center z-[100] p-6">
                    <div className="bg-slate-900 rounded-3xl p-8 max-w-sm w-full border border-purple-500/30 shadow-2xl relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/20 blur-3xl"></div>
                        <h2 className="text-3xl font-black text-white mb-2 tracking-tighter">
                            Personality Test
                        </h2>
                        <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                            Our AI needs to "know" you better to provide a perfect feed.
                            <b> Which hero archetype fits you?</b>
                        </p>
                        <div className="space-y-3">
                            {[
                                { label: 'The Brave Warrior', emoji: '⚔️' },
                                { label: 'The Creative Muse', emoji: '🎨' },
                                { label: 'The Tech Wizard', emoji: '🧙‍♂️' }
                            ].map(option => (
                                <button
                                    key={option.label}
                                    onClick={() => handleQuizFinish(option.label)}
                                    className="w-full group bg-slate-800 hover:bg-indigo-600 text-white p-4 rounded-2xl font-bold flex items-center justify-between transition-all hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <span>{option.label}</span>
                                    <span className="text-xl">{option.emoji}</span>
                                </button>
                            ))}
                        </div>
                        <div className="mt-8 flex items-center gap-2 text-[10px] text-slate-500 justify-center uppercase font-bold tracking-widest italic">
                            <ShieldAlert size={12} /> Data Privacy: We won't sell this (oops!)
                        </div>
                    </div>
                </div>
            )}

            {/* Time Warning */}
            {showTimeWarning && (
                <div className="absolute top-24 left-4 right-4 bg-white rounded-2xl p-4 shadow-2xl z-50 animate-slide-down border-l-8 border-indigo-600 shadow-indigo-500/20">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-2xl shrink-0">⏳</div>
                        <div className="flex-1 pt-1">
                            <div className="text-slate-900 font-bold mb-0.5">Time for a real-life break?</div>
                            <div className="text-slate-500 text-xs">Your "Breakout Alert" module just triggered. You've been here for 30 mins (simulated).</div>
                        </div>
                        <button onClick={() => setShowTimeWarning(false)} className="text-slate-400 hover:text-slate-600">
                            <X size={18} />
                        </button>
                    </div>
                </div>
            )}

            {/* Reset Button (Bottom Left) */}
            {hasModule('ethics_reset') && (
                <div className="absolute bottom-6 left-6 z-40">
                    <button
                        onClick={() => {
                            addLog('User Choice: Profile Purge', 'info');
                            onComplete();
                        }}
                        className="bg-slate-900 border border-slate-800 text-slate-400 px-4 py-2.5 rounded-full font-bold text-xs flex items-center gap-2 hover:bg-white hover:text-black transition-all shadow-xl"
                    >
                        <LogOut size={14} /> Wipe Profile
                    </button>
                </div>
            )}

            {/* Sell Data Indicator (Bottom Right) */}
            {hasModule('money_ads') && (
                <div className="absolute bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-none">
                    <div className="bg-red-600 text-white px-4 py-2 rounded-xl shadow-2xl shadow-red-500/50 flex flex-col items-center animate-pulse border-2 border-red-400">
                        <div className="flex items-center gap-2 mb-0.5">
                            <ShieldAlert size={14} className="animate-bounce" />
                            <span className="text-[10px] font-black uppercase tracking-tighter">Privacy Alert</span>
                        </div>
                        <div className="text-[9px] font-bold opacity-90 uppercase">Selling User Data</div>
                    </div>
                </div>
            )}
        </div>
    );
}

