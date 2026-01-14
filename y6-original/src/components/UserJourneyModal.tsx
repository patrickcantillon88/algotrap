
import React from 'react';
import { X, Map } from 'lucide-react';

interface UserJourneyModalProps {
    onClose: () => void;
}

export const UserJourneyModal: React.FC<UserJourneyModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white text-slate-900 w-full max-w-5xl h-[90vh] rounded-2xl shadow-2xl flex flex-col relative overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-50"
                >
                    <X size={24} />
                </button>

                <div className="p-8 border-b border-slate-200 bg-slate-50 flex items-center gap-4">
                    <div className="p-3 bg-indigo-100 rounded-lg">
                        <Map className="text-indigo-600" size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-900">User Journey Narrative</h2>
                        <p className="text-slate-500 text-sm">Click-by-Click Walkthrough</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 prose prose-slate max-w-none">
                    <div className="space-y-12">
                        {/* Section 1 */}
                        <section>
                            <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">1. Enter the Trap (The Narrative Arc)</h3>
                            <p className="text-slate-600 mb-4 text-sm bg-blue-50 p-4 rounded-lg border border-blue-100 italic">
                                <strong>Context:</strong> The student enters the role of "The Victim" (Jamie) to see how data is collected and used against them.
                            </p>
                            <table className="min-w-full text-sm">
                                <thead className="bg-slate-100/50">
                                    <tr>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">Step</th>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">Screen / State</th>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">User Action</th>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">System Response</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">01</td>
                                        <td className="p-3"><strong>Landing Page</strong><br /><span className="text-xs text-slate-500">Main dashboard</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Enter the Trap"</span></td>
                                        <td className="p-3 text-slate-600">Navigates to Introduction.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">02</td>
                                        <td className="p-3"><strong>Intro: Role Assignment</strong><br /><span className="text-xs text-slate-500">Subject #734 (Jamie)</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Start Narrative"</span></td>
                                        <td className="p-3 text-slate-600">Transitions to Profile Card.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">03-05</td>
                                        <td className="p-3"><strong>Intro Sequence</strong><br /><span className="text-xs text-slate-500">Subject, Incident, Warning</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Next" &rarr; "Enter"</span></td>
                                        <td className="p-3 text-slate-600">Navigates to Activity 1: Collect.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">06</td>
                                        <td className="p-3"><strong>Activity 1: The Feed</strong><br /><span className="text-xs text-slate-500">Video Grid</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Select 5 Videos</span></td>
                                        <td className="p-3 text-slate-600">Videos highlight. Counter increases.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">07</td>
                                        <td className="p-3"><strong>Activity 1: The Injection</strong><br /><span className="text-xs text-slate-500">"Viral Prank" appears</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Finish"</span></td>
                                        <td className="p-3 text-slate-600">Connection lines re-route to "Prank".</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">08-09</td>
                                        <td className="p-3"><strong>Activity 2: The Tally</strong><br /><span className="text-xs text-slate-500">Analysis Dashboard</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Run Algorithm"</span></td>
                                        <td className="p-3 text-slate-600">Chart animates. "Pranks" bar grows to 100%.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">10</td>
                                        <td className="p-3"><strong>Activity 2: Shadow Profile</strong><br /><span className="text-xs text-slate-500">"Interest: Pranks"</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Wait... That's Unfair!"</span></td>
                                        <td className="p-3 text-slate-600">Reveals ignored "Good" selections.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">12-14</td>
                                        <td className="p-3"><strong>Activity 3: Scenarios</strong><br /><span className="text-xs text-slate-500">Prediction Engine</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Make Good Choices</span></td>
                                        <td className="p-3 text-slate-600"><strong>System Overrides:</strong> Predicts "Prank" every time.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">16-18</td>
                                        <td className="p-3"><strong>Activity 4: The Loop</strong><br /><span className="text-xs text-slate-500">Corrupted Feed</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Reset Profile" x2</span></td>
                                        <td className="p-3 text-slate-600"><strong>System Lockout:</strong> "ACCOUNT FROZEN".</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">21-22</td>
                                        <td className="p-3"><strong>Activity 5: The Game</strong><br /><span className="text-xs text-slate-500">Escape Challenge</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click Good Videos</span></td>
                                        <td className="p-3 text-slate-600">Heals profile. Avoiding traps is key.</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 font-mono text-xs text-slate-400">24</td>
                                        <td className="p-3"><strong>Activity 6: The Choice</strong><br /><span className="text-xs text-slate-500">Final Decision</span></td>
                                        <td className="p-3"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold border border-slate-200">Click "Delete Account"</span></td>
                                        <td className="p-3 text-slate-600">The Screen goes black. Loop broken.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>

                        {/* Section 2 */}
                        <section>
                            <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">2. The Stations (Biometrics & Data)</h3>
                            <p className="text-slate-600 mb-4 text-sm bg-indigo-50 p-4 rounded-lg border border-indigo-100 italic">
                                <strong>Context:</strong> Interactive demos showing how specific data points are captured.
                            </p>
                            <table className="min-w-full text-sm">
                                <thead className="bg-slate-100/50">
                                    <tr>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">Station</th>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">Interaction</th>
                                        <th className="p-3 text-left font-bold text-slate-500 uppercase text-xs">The Reveal</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr>
                                        <td className="p-3"><strong>Station 1: The Profiler</strong><br /><span className="text-xs text-slate-500">Biometric Surveillance</span></td>
                                        <td className="p-3 relative">
                                            <span className="block mb-1">1. User moves head/blinks (Face Mesh).</span>
                                            <span className="block mb-1">2. User reads feed (Eye Tracking).</span>
                                        </td>
                                        <td className="p-3 bg-red-50/50 text-red-900">
                                            <strong>Shadow Profile:</strong><br />
                                            Traits: "Impulsive", "Anxious".<br />
                                            Value: ~$0.04.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-3"><strong>Station 2: The Spy</strong><br /><span className="text-xs text-slate-500">Attention Economy</span></td>
                                        <td className="p-3 relative">
                                            <span className="block mb-1">1. Watch Video (Keep Attention Bar full).</span>
                                            <span className="block mb-1">2. Look away &rarr; "ATTENTION DROPPING".</span>
                                        </td>
                                        <td className="p-3 bg-red-50/50 text-red-900">
                                            <strong>Engagement Report:</strong><br />
                                            "Time Wasted: 2mins".<br />
                                            Revenue: ~£30.00.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-3"><strong>Station 3: The Trojan Horse</strong><br /><span className="text-xs text-slate-500">Dark Patterns</span></td>
                                        <td className="p-3 relative">
                                            <span className="block mb-1">1. Tap Targets ("Contacts", "GPS").</span>
                                            <span className="block mb-1">2. Game is just a distration.</span>
                                        </td>
                                        <td className="p-3 bg-red-50/50 text-red-900">
                                            <strong>Data Audit:</strong><br />
                                            Scrollable list of logs (GPS, Mic Status).<br />
                                            "When free, YOU are the product."
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>

                        <section>
                            <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">3. Final Reflection</h3>
                            <div className="bg-slate-900 text-white p-6 rounded-xl">
                                <h4 className="font-bold text-lg mb-2">Total Surveillance Analysis</h4>
                                <ul className="space-y-2 text-sm text-slate-300">
                                    <li>• <strong>PROFILER:</strong> Knows WHO you are.</li>
                                    <li>• <strong>SPY:</strong> Knows WHAT you do.</li>
                                    <li>• <strong>TROJAN:</strong> Knows EVERYTHING else.</li>
                                </ul>
                                <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
                                    <span className="font-bold text-indigo-400">Result:</span>
                                    <span>Downloadable "Identity Audit" Card.</span>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};
