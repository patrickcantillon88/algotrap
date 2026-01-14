import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import ScrollTest from './pages/ScrollTest'
import ForYou from './pages/ForYou'
import AdDetective from './pages/AdDetective'
import CookieClicker from './pages/CookieClicker'
import StarterHome from './pages/StarterHome'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter basename="/starters">
            <Routes>
                <Route path="/" element={<StarterHome />} />
                <Route path="/scroll-test" element={<ScrollTest />} />
                <Route path="/for-you" element={<ForYou />} />
                <Route path="/ad-detective" element={<AdDetective />} />
                <Route path="/cookie-clicker" element={<CookieClicker />} />
            </Routes>
        </BrowserRouter>
    </React.StrictMode>,
)
