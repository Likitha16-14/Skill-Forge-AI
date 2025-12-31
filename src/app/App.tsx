import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { Registration } from './components/Registration';
import { ResumeBuilder } from './components/ResumeBuilder';
import { MockInterview } from './components/MockInterview';
import { CareerGuidance } from './components/CareerGuidance';
import { Dashboard } from './components/Dashboard';
import { SkillEvaluation } from './components/SkillEvaluation';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/mock-interview" element={<MockInterview />} />
        <Route path="/skill-evaluation" element={<SkillEvaluation />} />
        <Route path="/career-guidance" element={<CareerGuidance />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}