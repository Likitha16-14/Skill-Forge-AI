import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { CheckCircle2, Circle, TrendingUp, Book, Target } from 'lucide-react';

export function CareerGuidance() {
  const navigate = useNavigate();

  const currentSkills = ['JavaScript', 'React', 'HTML/CSS', 'Git', 'Python'];
  const requiredSkills = ['JavaScript', 'React', 'Node.js', 'MongoDB', 'REST APIs', 'TypeScript'];
  const learningRoadmap = [
    {
      phase: 'Phase 1: Foundation (Weeks 1-2)',
      completed: true,
      topics: ['Node.js Basics', 'Express.js Framework', 'HTTP & REST Concepts']
    },
    {
      phase: 'Phase 2: Database (Weeks 3-4)',
      completed: false,
      topics: ['MongoDB Fundamentals', 'Mongoose ODM', 'Database Design Patterns']
    },
    {
      phase: 'Phase 3: Advanced Concepts (Weeks 5-6)',
      completed: false,
      topics: ['Authentication & JWT', 'API Security', 'Deployment & DevOps']
    }
  ];

  const suggestedProjects = [
    'Build a RESTful API for a Task Management System',
    'Create a Real-time Chat Application using WebSockets',
    'Develop an E-commerce Backend with Payment Integration'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-6 py-4 max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
              <div className="size-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white">SF</span>
              </div>
              <span className="text-2xl">SkillForge AI</span>
            </div>
            <span className="text-gray-600">Career Guidance</span>
          </div>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-6xl space-y-6">
        {/* Career Recommendation */}
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="size-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="size-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Recommended Career Path</CardTitle>
                <CardDescription>Backend Java Developer</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm leading-relaxed text-gray-700">
                Based on your skills in <strong>Java, Python, and Database Management</strong>, combined with your interest in 
                <strong> Backend Development</strong>, we recommend pursuing a career as a Backend Java Developer. This role aligns 
                well with your technical foundation and market demand is high with average salaries ranging from $75k-$120k.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Skill Gap Analysis */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Skills</CardTitle>
              <CardDescription>Your existing technical skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {currentSkills.map(skill => (
                  <Badge key={skill} className="bg-green-600">
                    <CheckCircle2 className="size-3 mr-1" />
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
              <CardDescription>Skills needed for your target role</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {requiredSkills.map(skill => {
                  const hasSkill = currentSkills.includes(skill);
                  return (
                    <Badge 
                      key={skill} 
                      variant={hasSkill ? 'default' : 'outline'}
                      className={hasSkill ? 'bg-green-600' : 'border-orange-400 text-orange-700'}
                    >
                      {hasSkill ? <CheckCircle2 className="size-3 mr-1" /> : <Circle className="size-3 mr-1" />}
                      {skill}
                    </Badge>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skill Match */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Match Analysis</CardTitle>
            <CardDescription>How well your skills match the recommended role</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Match</span>
                <span className="text-2xl">72%</span>
              </div>
              <Progress value={72} className="h-3" />
            </div>
            <p className="text-sm text-gray-600">
              You have 3 out of 6 required skills. Focus on learning Node.js, MongoDB, and TypeScript to reach 100% match.
            </p>
          </CardContent>
        </Card>

        {/* Learning Roadmap */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Book className="size-6 text-blue-600" />
              <div>
                <CardTitle>Personalized Learning Roadmap</CardTitle>
                <CardDescription>6-week plan to achieve your career goals</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {learningRoadmap.map((phase, index) => (
              <Card key={index} className={phase.completed ? 'border-green-200 bg-green-50' : 'border-gray-200'}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    {phase.completed ? (
                      <CheckCircle2 className="size-5 text-green-600" />
                    ) : (
                      <Circle className="size-5 text-gray-400" />
                    )}
                    <CardTitle className="text-base">{phase.phase}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Topics to Cover:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {phase.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-blue-600">→</span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        {/* Suggested Projects */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Target className="size-6 text-blue-600" />
              <div>
                <CardTitle>Suggested Projects</CardTitle>
                <CardDescription>Build these to strengthen your portfolio</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {suggestedProjects.map((project, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg hover:border-blue-600 transition-colors">
                  <div className="size-8 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{project}</p>
                    <p className="text-xs text-gray-500 mt-1">Estimated time: 2-3 weeks</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resources */}
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle>Recommended Resources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-sm space-y-2">
              <div className="flex items-start gap-2">
                <Book className="size-4 mt-0.5 text-green-700" />
                <div>
                  <p className="font-medium">Online Courses</p>
                  <p className="text-xs text-gray-600">Udemy, Coursera, freeCodeCamp</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Book className="size-4 mt-0.5 text-green-700" />
                <div>
                  <p className="font-medium">Documentation</p>
                  <p className="text-xs text-gray-600">Official Node.js and MongoDB docs</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Book className="size-4 mt-0.5 text-green-700" />
                <div>
                  <p className="font-medium">Practice Platforms</p>
                  <p className="text-xs text-gray-600">LeetCode, HackerRank, CodeSignal</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700" size="lg" onClick={() => navigate('/dashboard')}>
            Track My Progress
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/resume-builder')}>
            Update Resume
          </Button>
        </div>
      </div>
    </div>
  );
}
