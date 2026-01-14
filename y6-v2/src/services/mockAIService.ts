export interface AIAnalysis {
    verdict: string;
    summary: string;
    tip: string;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

export const MockAIService = {
    // Station 1: Privacy Audit (Assumption Machine) - Simplified for Age 11
    getPrivacyAudit: (age: number, gender: string, mood: string): Promise<string> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                let audit = `🛑 DATA CAPTURED: ${gender.toUpperCase()} / AGE EST. ${age}\n\n`;

                if (age < 18) {
                    audit += "⚠️ CHILD DETECTED. The algorithm is now building your 'Digital Twin'. It thinks you like fast-paced videos because they keep you glued to the screen.";
                } else {
                    audit += "⚠️ TARGET DETECTED. High value for advertisers. Your data is being auctioned off in milliseconds.";
                }

                if (mood === 'Sad' || mood === 'Fearful') {
                    audit += "\n\n🚨 VULNERABILITY ALERT: You look sad. The algorithm might show you ads for 'Comfort Food' or endless funny cat videos to keep you scrolling until you buy something.";
                } else if (mood === 'Happy') {
                    audit += "\n\n✅ ENGAGEMENT OPPORTUNITY: You look happy. The algorithm will show you 'Trendy' content to keep your mood up so you stay on the app longer.";
                }

                resolve(audit);
            }, 1000);
        });
    },

    // Station 2: FocusFlow Session Verdict - Simplified for Age 11
    getSessionVerdict: (blinkRate: number, gazeFocusScore: number, noiseLevel: number): Promise<AIAnalysis> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                let verdict = "In The Zone 🌟";
                let risk: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
                let tip = "Keep crushing it!";
                let summary = "Your focus is laser sharp. No distractions detected.";

                if (gazeFocusScore < 50) {
                    verdict = "Distracted 🙄";
                    risk = "High";
                    summary = "You keep looking away! The algorithm thinks you are bored and is about to send a notification to pull you back.";
                    tip = "Put your phone in 'Jail' (another room).";
                }
                else if (blinkRate > 30) {
                    verdict = "Brain Fried 🧠";
                    risk = "Medium";
                    summary = `You are blinking way too fast (${blinkRate} BPM). Your brain is tired of processing pixels.`;
                    tip = "Look at a wall for 20 seconds. Seriously. Do it now.";
                }
                else if (noiseLevel > 60) {
                    verdict = "Too Loud 🔊";
                    risk = "High";
                    summary = "It's too noisy in here. You can't think deeply when your ears are busy.";
                    tip = "Headphones ON or find a quiet corner.";
                }

                resolve({
                    verdict,
                    summary,
                    tip,
                    riskLevel: risk
                });
            }, 1500);
        });
    }
};
