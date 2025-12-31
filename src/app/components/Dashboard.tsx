import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Award,
  ArrowRight,
  CheckCircle2,
  Clock,
  Target
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

export function Dashboard() {
  const navigate = useNavigate();

  const skillMatchData = [
    { skill: 'JavaScript', current: 85, required: 90 },
    { skill: 'React', current: 80, required: 85 },
    { skill: 'Node.js', current: 60, required: 80 },
    { skill: 'Database', current: 70, required: 75 },
    { skill: 'DSA', current: 65, required: 85 }
  ];

  const recentActivity = [
    { action: 'Updated resume with new project', time: '2 hours ago', icon: <FileText className="size-4" /> },
    { action: 'Completed JavaScript mock interview', time: '1 day ago', icon: <MessageSquare className="size-4" /> },
    { action: 'Viewed skill evaluation report', time: '1 day ago', icon: <CheckCircle2 className="size-4" /> },
    { action: 'Learned Node.js basics', time: '2 days ago', icon: <CheckCircle2 className="size-4" /> },
    { action: 'Career path recommendation generated', time: '3 days ago', icon: <TrendingUp className="size-4" /> }
  ];

  const nextActions = [
    {
      title: 'Improve Resume Summary',
      description: 'Add quantifiable achievements to your summary',
      action: 'Edit Resume',
      icon: <FileText className="size-5" />,
      color: 'blue',
      path: '/resume-builder'
    },
    {
      title: 'Practice Mock Interview',
      description: 'Take an intermediate level interview for Node.js',
      action: 'Start Interview',
      icon: <MessageSquare className="size-5" />,
      color: 'green',
      path: '/mock-interview'
    },
    {
      title: 'Learn TypeScript',
      description: 'Fill your skill gap to reach 100% match',
      action: 'View Roadmap',
      icon: <Target className="size-5" />,
      color: 'purple',
      path: '/career-guidance'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-6 py-4 max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white">SF</span>
            </div>
            <span className="text-2xl">SkillForge AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost">
              <Award className="size-4 mr-2" />
              Achievements
            </Button>
            <Button variant="outline">Profile</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome back, John! 👋</h1>
          <p className="text-gray-600">Here's your job readiness progress</p>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-l-4 border-l-blue-600">
            <CardHeader className="pb-3">
              <CardDescription>Resume Completion</CardDescription>
              <div className="flex items-baseline gap-2">
                <CardTitle className="text-4xl">85%</CardTitle>
                <span className="text-sm text-green-600">+5% this week</span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={85} className="h-2" />
              <p className="text-xs text-gray-500 mt-2">Add 2 more projects to reach 100%</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-600">
            <CardHeader className="pb-3">
              <CardDescription>Interview Readiness</CardDescription>
              <div className="flex items-baseline gap-2">
                <CardTitle className="text-4xl">72%</CardTitle>
                <span className="text-sm text-green-600">+8% this week</span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={72} className="h-2" />
              <p className="text-xs text-gray-500 mt-2">Practice 3 more interviews</p>
              <Button 
                size="sm" 
                variant="outline" 
                className="w-full mt-3 text-xs"
                onClick={() => navigate('/skill-evaluation')}
              >
                View Detailed Evaluation
              </Button>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-600">
            <CardHeader className="pb-3">
              <CardDescription>Skill Match Score</CardDescription>
              <div className="flex items-baseline gap-2">
                <CardTitle className="text-4xl">68%</CardTitle>
                <span className="text-sm text-orange-600">↓ 2% gap</span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={68} className="h-2" />
              <p className="text-xs text-gray-500 mt-2">Learn TypeScript and MongoDB</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content - 2 columns */}
          <div className="md:col-span-2 space-y-6">
            {/* Skill Match Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Skill Gap Analysis</CardTitle>
                <CardDescription>Current vs Required Skills for Backend Developer</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={skillMatchData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="skill" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="current" fill="#3b82f6" name="Your Skills" />
                    <Bar dataKey="required" fill="#10b981" name="Required" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Progress Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest actions and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0">
                      <div className="size-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        {activity.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="size-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Recommended Actions */}
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg">Recommended Next Steps</CardTitle>
                <CardDescription>Actions to improve your readiness</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {nextActions.map((action, index) => (
                  <Card key={index} className="cursor-pointer hover:border-blue-600 transition-colors" onClick={() => navigate(action.path)}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`size-10 bg-${action.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          {action.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium mb-1">{action.title}</p>
                          <p className="text-xs text-gray-600 mb-2">{action.description}</p>
                          <Button size="sm" variant="outline" className="text-xs h-7">
                            {action.action}
                            <ArrowRight className="size-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Interviews Completed</span>
                  <Badge>5</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Resume Downloads</span>
                  <Badge>12</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Learning Streak</span>
                  <Badge className="bg-green-600">7 days 🔥</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Skills Learned</span>
                  <Badge>8</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Career Path */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
              <CardHeader>
                <CardTitle className="text-lg">Your Career Path</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">Backend Java Developer</p>
                  <p className="text-sm text-gray-600">Match: 72%</p>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700" size="sm" onClick={() => navigate('/career-guidance')}>
                    View Full Roadmap
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}