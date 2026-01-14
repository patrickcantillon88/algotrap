import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sphere, Html, Icosahedron, Torus, Text } from '@react-three/drei';
import * as THREE from 'three';
import { Vector3 } from 'three';

// --- Types ---
type EnemyData = {
    id: string;
    position: Vector3;
    type: 'TRACKER' | 'ADWARE';
    speed: number;
    hp: number;
};

type ExplosionData = {
    id: string;
    position: Vector3;
    color: string;
    scale: number;
}

// --- Utils ---
const randomRange = (min: number, max: number) => Math.random() * (max - min) + min;

const spawnEnemy = (): EnemyData => {
    // Spawn at a random position on a sphere of radius 15
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 15;

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    const isAdware = Math.random() > 0.7;

    return {
        id: Math.random().toString(36).substr(2, 9),
        position: new Vector3(x, y, z),
        type: isAdware ? 'ADWARE' : 'TRACKER',
        speed: isAdware ? 2.5 : 1.5, // Adware is faster
        hp: isAdware ? 1 : 2
    };
};

// --- Components ---

const Explosion = ({ position, color, onComplete }: { position: Vector3, color: string, onComplete: () => void }) => {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.scale.multiplyScalar(1 + delta * 3);
            groupRef.current.children.forEach((child) => {
                if (child instanceof THREE.Mesh) {
                    (child.material as THREE.Material).opacity -= delta * 1.5;
                }
            });
            if (groupRef.current.scale.x > 2) {
                onComplete();
            }
        }
    });

    return (
        <group position={position} ref={groupRef}>
            {[...Array(5)].map((_, i) => (
                <mesh key={i} position={[Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshBasicMaterial color={color} transparent opacity={1} />
                </mesh>
            ))}
        </group>
    )
}

const Enemy = ({ data, onHit, onReachCore }: { data: EnemyData, onHit: (id: string) => void, onReachCore: (id: string) => void }) => {
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // Move towards center (0,0,0)
            const dir = new Vector3(0, 0, 0).sub(meshRef.current.position).normalize();
            meshRef.current.position.add(dir.multiplyScalar(data.speed * delta));

            // Rotate just for fun
            meshRef.current.rotation.x += delta * 2;
            meshRef.current.rotation.y += delta * 2;

            // Check distance to core
            if (meshRef.current.position.length() < 2.5) { // Core radius approx
                onReachCore(data.id);
            }
        }
    });

    const color = data.type === 'TRACKER' ? '#ef4444' : '#fb923c'; // Red vs Orange

    return (
        <group position={data.position} ref={meshRef} onClick={(e) => { e.stopPropagation(); onHit(data.id); }}>
            {data.type === 'TRACKER' ? (
                <Icosahedron args={[0.6, 0]}>
                    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe />
                </Icosahedron>
            ) : (
                <mesh>
                    <boxGeometry args={[0.5, 0.5, 0.5]} />
                    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
                </mesh>
            )}
            {/* Hitbox text overlay for easier clicking if needed, but mesh click should work */}
        </group>
    );
};

const Core = ({ health }: { health: number }) => {
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y -= delta * 0.5;
        }
    });

    // Pulse red when low health
    const color = health < 30 ? '#ef4444' : '#4f46e5';

    return (
        <group ref={meshRef}>
            {/* Inner Core */}
            <Sphere args={[1.5, 16, 16]}>
                <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={health < 30 ? 2 : 0.5} />
            </Sphere>
            {/* Shield Rings */}
            <Torus args={[2.5, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color="#6366f1" transparent opacity={0.3} />
            </Torus>
            <Torus args={[2.2, 0.02, 16, 100]} rotation={[0, 0, 0]}>
                <meshStandardMaterial color="#818cf8" transparent opacity={0.3} />
            </Torus>
        </group>
    );
};

// --- Main Game Scene ---

const GameScene = ({ onGameOver, setScore, score }: { onGameOver: () => void, setScore: React.Dispatch<React.SetStateAction<number>>, score: number }) => {
    const [enemies, setEnemies] = useState<EnemyData[]>([]);
    const [explosions, setExplosions] = useState<ExplosionData[]>([]);
    const [health, setHealth] = useState(100);
    const [spawnRate, setSpawnRate] = useState(2000); // ms

    // Spawning Logic
    useEffect(() => {
        const interval = setInterval(() => {
            setEnemies(prev => [...prev, spawnEnemy()]);
        }, spawnRate);
        return () => clearInterval(interval);
    }, [spawnRate]);

    // Comparison Logic / Difficulty Ramp
    useEffect(() => {
        if (score > 500) setSpawnRate(1500);
        if (score > 1000) setSpawnRate(1000);
        if (score > 2000) setSpawnRate(800);
        if (score > 5000) setSpawnRate(500);
    }, [score]);

    const handleHit = (id: string) => {
        setEnemies(prev => {
            const hitEnemy = prev.find(e => e.id === id);
            if (!hitEnemy) return prev;

            // Spawn explosion effect
            setExplosions(exps => [...exps, {
                id: Math.random().toString(),
                position: hitEnemy.position.clone(),
                color: hitEnemy.type === 'TRACKER' ? '#ef4444' : '#fb923c',
                scale: 1
            }]);

            // Add score
            setScore(s => s + (hitEnemy.type === 'TRACKER' ? 100 : 200));

            // Remove enemy
            return prev.filter(e => e.id !== id);
        });
    };

    const handleReachCore = (id: string) => {
        setEnemies(prev => {
            const enemy = prev.find(e => e.id === id);
            if (!enemy) return prev;

            // Damage
            const damage = enemy.type === 'TRACKER' ? 10 : 20;
            const newHealth = Math.max(0, health - damage);
            setHealth(newHealth);

            if (newHealth <= 0) {
                onGameOver();
            }

            return prev.filter(e => e.id !== id);
        });
    };

    const removeExplosion = (id: string) => {
        setExplosions(prev => prev.filter(e => e.id !== id));
    }

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <Core health={health} />

            {enemies.map(enemy => (
                <Enemy key={enemy.id} data={enemy} onHit={handleHit} onReachCore={handleReachCore} />
            ))}

            {explosions.map(exp => (
                <Explosion key={exp.id} position={exp.position} color={exp.color} onComplete={() => removeExplosion(exp.id)} />
            ))}

            {/* In-Game HUD via HTML overlay */}
            <Html position={[0, 4, 0]} center>
                <div style={{ color: 'white', fontFamily: 'monospace', textAlign: 'center', pointerEvents: 'none', userSelect: 'none' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{score}</div>
                    <div style={{ color: health < 30 ? '#ef4444' : '#4ade80' }}>Integrity: {health}%</div>
                </div>
            </Html>
        </>
    );
};

// --- App Shell ---

function App() {
    const [gameState, setGameState] = useState<'START' | 'PLAYING' | 'GAMEOVER'>('START');
    const [score, setScore] = useState(0);

    return (
        <div style={{ width: '100vw', height: '100vh', background: '#0f172a', position: 'relative' }}>

            {/* UI Overlay */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, pointerEvents: 'none' }}>
                {/* Back Button */}
                <a href="/" style={{ position: 'absolute', top: 20, left: 20, pointerEvents: 'auto', textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.7, fontSize: '0.9rem', fontWeight: 'bold' }}>
                    <span>←</span> Teacher Hub
                </a>

                <div style={{ position: 'absolute', top: 50, left: 20, pointerEvents: 'auto' }}>
                    <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Data Defense</h1>
                    <p style={{ margin: 0, opacity: 0.7 }}>Click packets to block them.</p>
                </div>

                {gameState === 'START' && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', pointerEvents: 'auto', background: 'rgba(0,0,0,0.7)' }}>
                        <div style={{ textAlign: 'center', maxWidth: 500, padding: 20 }}>
                            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#6366f1' }}>Data Defense</h1>
                            <p style={{ margin: '0 0 2rem', color: '#cbd5e1', fontSize: '1.2rem', lineHeight: 1.6 }}>
                                You are the shield! 🛡️
                                <br /><br />
                                Bad programs want to steal your digital secrets.
                                <br />
                                <span style={{ color: '#ef4444', fontWeight: 'bold' }}>RED Shapes</span> are Spies.
                                <br />
                                <span style={{ color: '#fb923c', fontWeight: 'bold' }}>ORANGE Shapes</span> are annoying Ads.
                                <br /><br />
                                <strong>Click them fast</strong> to zap them before they touch your Identity Core!
                            </p>
                            <button
                                onClick={() => { setScore(0); setGameState('PLAYING'); }}
                                style={{ padding: '1rem 3rem', fontSize: '1.2rem', background: '#4f46e5', border: 'none', borderRadius: '1rem', color: 'white', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(99,102,241,0.5)' }}
                            >
                                I'M READY! 🛡️
                            </button>
                        </div>
                    </div>
                )}

                {gameState === 'GAMEOVER' && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', pointerEvents: 'auto', background: 'rgba(15, 23, 42, 0.9)' }}>
                        <div style={{ textAlign: 'center' }}>
                            <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: '#ef4444' }}>SYSTEM COMPROMISED</h1>
                            <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Final Score: {score}</p>
                            <button
                                onClick={() => { setScore(0); setGameState('PLAYING'); }}
                                style={{ padding: '1rem 3rem', fontSize: '1.2rem', background: '#4f46e5', border: 'none', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                REBOOT SYSTEM
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
                {gameState === 'PLAYING' && (
                    <GameScene onGameOver={() => setGameState('GAMEOVER')} setScore={setScore} score={score} />
                )}
                {gameState !== 'PLAYING' && (
                    <>
                        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
                        <ambientLight intensity={0.2} />
                        <Core health={100} />
                    </>
                )}
            </Canvas>
        </div>
    );
}

export default App;
