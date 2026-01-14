import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Station1 from './pages/Station1';
import Station2 from './pages/Station2';
import Station3 from './pages/Station3';
import ActivityOne from './pages/activities/ActivityOne';
import Activity2 from './pages/activities/Activity2';
import Activity3 from './pages/activities/Activity3';
import Activity4 from './pages/activities/Activity4';
import Activity5 from './pages/activities/Activity5';
import Activity6 from './pages/activities/Activity6';
import { IntroMission } from './pages/activities/insta-trap/01_Intro';
import { PipelineExplanation } from './pages/activities/insta-trap/01_Pipeline';
import { ModuleCapture } from './pages/activities/insta-trap/02_Capture';
import { ModuleEngage } from './pages/activities/insta-trap/03_Engage';
import { ModuleMonetize } from './pages/activities/insta-trap/04_Monetize';
import { ModuleEthics } from './pages/activities/insta-trap/05_Ethics';
import { BuilderStudio } from './pages/activities/insta-trap/06_Studio';
import { PeerExperience } from './pages/activities/insta-trap/components/PeerExperience';
import Intro from './pages/activities/1.Intro';
import Summary from './pages/Summary';
import FinalReflection from './pages/FinalReflection';

import { SessionProvider } from './context/SessionContext';
import WebDeck from './pages/WebDeck';

function App() {
  return (
    <SessionProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* Teacher Deck - Full screen */}
          <Route path="/teacher/deck" element={<WebDeck />} />

          {/* Main App */}
          <Route path="/" element={<Layout />}>
            {/* New Landing Page */}
            <Route index element={<LandingPage />} />

            {/* Lesson 1: Pipeline Journey */}
            <Route path="intro" element={<Intro />} />
            <Route path="activity/1" element={<ActivityOne />} />
            <Route path="activity/2" element={<Activity2 />} />
            <Route path="activity/3" element={<Activity3 />} />
            <Route path="activity/4" element={<Activity4 />} />
            <Route path="activity/5" element={<Activity5 />} />
            <Route path="activity/6" element={<Activity6 />} />

            {/* Lesson 2: Architect Labs */}
            <Route path="activity/7" element={<IntroMission />} />
            <Route path="activity/pipeline" element={<PipelineExplanation />} />
            <Route path="activity/8" element={<ModuleCapture />} />
            <Route path="activity/9" element={<ModuleEngage />} />
            <Route path="activity/10" element={<ModuleMonetize />} />
            <Route path="activity/11" element={<ModuleEthics />} />
            <Route path="activity/12" element={<BuilderStudio />} />
            <Route path="activity/peer/:sessionId" element={<PeerExperience />} />
            <Route path="activity/7/run/:sessionId" element={<PeerExperience />} />

            {/* Lesson 3: Biometric Stations */}
            <Route path="station-1" element={<Station1 />} />
            <Route path="station-2" element={<Station2 />} />
            <Route path="station-3" element={<Station3 />} />

            {/* Reflection */}
            <Route path="summary" element={<Summary />} />
            <Route path="activity/final-reflection" element={<FinalReflection />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  );
}

export default App;
