import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { FileText, MessageSquare, TrendingUp, Activity } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FileText className="size-12 text-blue-600" />,
      title: 'ATS-Friendly Resume Builder',
      description: 'Create professional resumes that pass Applicant Tracking Systems with AI-powered suggestions and templates.'
    },
    {
      icon: <MessageSquare className="size-12 text-blue-600" />,
      title: 'Skill-Based Mock Interviews',
      description: 'Practice with AI-driven mock interviews tailored to your skill level and get instant feedback.'
    },
    {
      icon: <TrendingUp className="size-12 text-blue-600" />,
      title: 'Personalized Career Guidance',
      description: 'Get AI-recommended career paths based on your skills, interests, and market trends.'
    },
    {
      icon: <Activity className="size-12 text-blue-600" />,
      title: 'Progress Tracking Dashboard',
      description: 'Monitor your job readiness score and track improvements across all areas.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="size-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white">SF</span>
            </div>
            <span className="text-2xl">SkillForge AI</span>
          </div>
          <Button variant="outline" onClick={() => navigate('/register')}>
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 max-w-7xl">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
            🎯 Your Career Torch-Bearer
          </div>
          <h1 className="text-5xl mb-6 text-gray-900">
            Build Job-Ready Resumes. Practice Interviews. Get Career Guidance.
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            An AI-powered platform helping students and freshers become placement-ready.
          </p>
          <p className="text-base text-gray-500 mb-8 max-w-2xl mx-auto">
            We evaluate your technical, communication, and soft skills through AI-driven mock interviews, 
            provide personalized feedback, and guide you with tailored learning paths to boost your confidence 
            and employability.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              onClick={() => navigate('/register')}
            >
              Get Started Free
            </Button>
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            ✓ No credit card required  ✓ Free forever  ✓ Used by 10,000+ students
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-16 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-blue-600 transition-colors">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 mt-16">
        <div className="container mx-auto px-6 py-8 max-w-7xl">
          <div className="text-center text-gray-600">
            <p className="text-sm">Hackathon MVP Project - SkillForge AI</p>
            <p className="text-xs mt-2">Empowering students to become job-ready</p>
          </div>
        </div>
      </footer>
    </div>
  );
}