import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, 
  Video, 
  FileText, 
  Award,
  TrendingUp,
  Brain,
  MessageCircle,
  Target,
  ExternalLink
} from 'lucide-react';

export function SkillEvaluation() {
  const navigate = useNavigate();

  const skillEvaluation = {
    technical: {
      score: 78,
      strengths: [
        'Strong understanding of JavaScript fundamentals',
        'Good grasp of React component lifecycle',
        'Efficient problem-solving approach'
      ],
      improvements: [
        'Deepen knowledge of advanced React patterns',
        'Learn more about performance optimization',
        'Practice system design concepts'
      ]
    },
    communication: {
      score: 72,
      strengths: [
        'Clear and articulate explanations',
        'Good use of technical terminology',
        'Confident delivery'
      ],
      improvements: [
        'Structure answers more concisely',
        'Use more real-world examples',
        'Improve body language (if video interview)'
      ]
    },
    softSkills: {
      score: 85,
      strengths: [
        'Shows enthusiasm and passion',
        'Problem-solving mindset',
        'Willingness to learn'
      ],
      improvements: [
        'Develop leadership examples',
        'Prepare STAR method stories',
        'Practice handling pressure situations'
      ]
    }
  };

  const learningResources = {
    courses: [
      {
        title: 'Advanced React Patterns',
        platform: 'Frontend Masters',
        duration: '4 hours',
        level: 'Advanced',
        url: '#'
      },
      {
        title: 'System Design for Interviews',
        platform: 'educative.io',
        duration: '8 hours',
        level: 'Intermediate',
        url: '#'
      },
      {
        title: 'JavaScript Algorithms & Data Structures',
        platform: 'freeCodeCamp',
        duration: '300 hours',
        level: 'Intermediate',
        url: '#'
      }
    ],
    videos: [
      {
        title: 'How to Answer Technical Interview Questions',
        channel: 'Tech Interview Pro',
        duration: '15 min',
        url: '#'
      },
      {
        title: 'Common React Interview Questions Explained',
        channel: 'Traversy Media',
        duration: '45 min',
        url: '#'
      }
    ],
    articles: [
      {
        title: 'Mastering the STAR Method for Behavioral Interviews',
        source: 'Medium',
        readTime: '8 min',
        url: '#'
      },
      {
        title: 'Top 50 React Interview Questions',
        source: 'Dev.to',
        readTime: '12 min',
        url: '#'
      }
    ],
    practice: [
      {
        title: 'LeetCode',
        description: 'Practice coding problems for technical interviews',
        type: 'Coding',
        url: '#'
      },
      {
        title: 'Pramp',
        description: 'Free peer-to-peer mock interviews',
        type: 'Mock Interview',
        url: '#'
      },
      {
        title: 'Interviewing.io',
        description: 'Anonymous technical interviews with engineers',
        type: 'Mock Interview',
        url: '#'
      }
    ]
  };

  const careerTips = [
    {
      title: 'Build a Strong Portfolio',
      description: 'Create 3-5 high-quality projects that demonstrate your skills. Include live demos and well-documented code on GitHub.',
      icon: <Target className="size-5 text-blue-600" />
    },
    {
      title: 'Network Actively',
      description: 'Attend tech meetups, connect with professionals on LinkedIn, and engage in tech communities. 70% of jobs are filled through networking.',
      icon: <MessageCircle className="size-5 text-green-600" />
    },
    {
      title: 'Contribute to Open Source',
      description: 'Contributing to open source projects shows initiative and helps you learn from experienced developers.',
      icon: <Award className="size-5 text-purple-600" />
    },
    {
      title: 'Stay Updated',
      description: 'Technology evolves rapidly. Follow tech blogs, podcasts, and newsletters to stay current with industry trends.',
      icon: <Brain className="size-5 text-orange-600" />
    }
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
            <span className="text-gray-600">Skill Evaluation & Resources</span>
          </div>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-7xl space-y-8">
        {/* Overall Score */}
        <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <CardHeader>
            <CardTitle className="text-2xl">Your Interview Performance</CardTitle>
            <CardDescription>Based on your recent mock interview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="size-24 mx-auto bg-blue-600 rounded-full flex items-center justify-center mb-3">
                  <span className="text-3xl text-white">{skillEvaluation.technical.score}</span>
                </div>
                <p className="font-medium">Technical Skills</p>
                <Progress value={skillEvaluation.technical.score} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="size-24 mx-auto bg-green-600 rounded-full flex items-center justify-center mb-3">
                  <span className="text-3xl text-white">{skillEvaluation.communication.score}</span>
                </div>
                <p className="font-medium">Communication</p>
                <Progress value={skillEvaluation.communication.score} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="size-24 mx-auto bg-purple-600 rounded-full flex items-center justify-center mb-3">
                  <span className="text-3xl text-white">{skillEvaluation.softSkills.score}</span>
                </div>
                <p className="font-medium">Soft Skills</p>
                <Progress value={skillEvaluation.softSkills.score} className="mt-2 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Feedback */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Technical Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2 text-green-700">✓ Strengths</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  {skillEvaluation.technical.strengths.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium mb-2 text-orange-700">⚡ Improve</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  {skillEvaluation.technical.improvements.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Communication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2 text-green-700">✓ Strengths</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  {skillEvaluation.communication.strengths.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium mb-2 text-orange-700">⚡ Improve</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  {skillEvaluation.communication.improvements.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Soft Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2 text-green-700">✓ Strengths</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  {skillEvaluation.softSkills.strengths.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium mb-2 text-orange-700">⚡ Improve</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  {skillEvaluation.softSkills.improvements.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Learning Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <BookOpen className="size-6 text-blue-600" />
              Personalized Learning Resources
            </CardTitle>
            <CardDescription>Curated resources to help you improve</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="courses">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="videos">Videos</TabsTrigger>
                <TabsTrigger value="articles">Articles</TabsTrigger>
                <TabsTrigger value="practice">Practice</TabsTrigger>
              </TabsList>

              <TabsContent value="courses" className="space-y-4 mt-4">
                {learningResources.courses.map((course, i) => (
                  <Card key={i} className="hover:border-blue-600 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">{course.title}</h4>
                          <div className="flex gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">{course.platform}</Badge>
                            <Badge variant="outline" className="text-xs">{course.duration}</Badge>
                            <Badge className="text-xs bg-blue-600">{course.level}</Badge>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="size-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="videos" className="space-y-4 mt-4">
                {learningResources.videos.map((video, i) => (
                  <Card key={i} className="hover:border-blue-600 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-3 flex-1">
                          <Video className="size-5 text-red-600 flex-shrink-0 mt-1" />
                          <div>
                            <h4 className="font-medium mb-1">{video.title}</h4>
                            <p className="text-sm text-gray-600">{video.channel} • {video.duration}</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="size-3 mr-1" />
                          Watch
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="articles" className="space-y-4 mt-4">
                {learningResources.articles.map((article, i) => (
                  <Card key={i} className="hover:border-blue-600 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-3 flex-1">
                          <FileText className="size-5 text-blue-600 flex-shrink-0 mt-1" />
                          <div>
                            <h4 className="font-medium mb-1">{article.title}</h4>
                            <p className="text-sm text-gray-600">{article.source} • {article.readTime} read</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="size-3 mr-1" />
                          Read
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="practice" className="space-y-4 mt-4">
                {learningResources.practice.map((platform, i) => (
                  <Card key={i} className="hover:border-blue-600 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">{platform.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{platform.description}</p>
                          <Badge variant="outline" className="text-xs">{platform.type}</Badge>
                        </div>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="size-3 mr-1" />
                          Visit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Career Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <TrendingUp className="size-6 text-green-600" />
              Career Tips & Advice
            </CardTitle>
            <CardDescription>Expert guidance to boost your employability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {careerTips.map((tip, i) => (
                <Card key={i} className="border-l-4 border-l-blue-600">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="size-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {tip.icon}
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">{tip.title}</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700" size="lg" onClick={() => navigate('/career-guidance')}>
            View Complete Roadmap
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/mock-interview')}>
            Practice More Interviews
          </Button>
        </div>
      </div>
    </div>
  );
}
