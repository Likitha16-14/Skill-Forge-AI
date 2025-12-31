import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Clock, ChevronRight, RotateCcw } from 'lucide-react';
import { evaluateAnswer, EvaluationResult } from './AnswerEvaluator';

const questions = {
  beginner: [
    "What is the difference between let, const, and var in JavaScript?",
    "Explain the concept of Object-Oriented Programming",
    "What is a database and why do we need it?",
    "Describe the difference between HTML and CSS",
    "What is your greatest strength and how does it help in software development?"
  ],
  intermediate: [
    "Explain the event loop in JavaScript and how async/await works",
    "What are the SOLID principles in software development?",
    "How does indexing improve database performance?",
    "Describe RESTful API design principles",
    "Tell me about a challenging project you worked on and how you overcame obstacles"
  ]
};

export function MockInterview() {
  const navigate = useNavigate();
  const [hasStarted, setHasStarted] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate'>('beginner');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  const questionsList = questions[selectedLevel];
  const progress = ((currentQuestion + 1) / questionsList.length) * 100;

  const startInterview = () => {
    if (selectedSkill && selectedLevel) {
      setHasStarted(true);
    }
  };

  const submitAnswer = () => {
    // Evaluate the answer using our AI engine
    const result = evaluateAnswer(questionsList[currentQuestion], answer);
    setEvaluation(result);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < questionsList.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer('');
      setShowFeedback(false);
      setTimeElapsed(0);
    } else {
      navigate('/career-guidance');
    }
  };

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
            <span className="text-gray-600">Mock Interview</span>
          </div>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-5xl">
        {!hasStarted ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Start Your Mock Interview</CardTitle>
              <CardDescription>Select your skill and difficulty level to begin</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Skill</label>
                <Select value={selectedSkill} onValueChange={setSelectedSkill}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a skill" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="javascript">JavaScript</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                    <SelectItem value="dsa">Data Structures & Algorithms</SelectItem>
                    <SelectItem value="webdev">Web Development</SelectItem>
                    <SelectItem value="database">Database Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Interview Level</label>
                <div className="grid grid-cols-2 gap-4">
                  <Card 
                    className={`cursor-pointer border-2 ${selectedLevel === 'beginner' ? 'border-blue-600 bg-blue-50' : ''}`}
                    onClick={() => setSelectedLevel('beginner')}
                  >
                    <CardHeader>
                      <CardTitle className="text-base">Beginner</CardTitle>
                      <CardDescription className="text-xs">Fundamental concepts and basics</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card 
                    className={`cursor-pointer border-2 ${selectedLevel === 'intermediate' ? 'border-blue-600 bg-blue-50' : ''}`}
                    onClick={() => setSelectedLevel('intermediate')}
                  >
                    <CardHeader>
                      <CardTitle className="text-base">Intermediate</CardTitle>
                      <CardDescription className="text-xs">Advanced topics and applications</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </div>

              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700" 
                size="lg"
                onClick={startInterview}
                disabled={!selectedSkill}
              >
                Start Interview
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm text-gray-600">Question {currentQuestion + 1} of {questionsList.length}</CardTitle>
                    <Progress value={progress} className="mt-2 h-2 w-48" />
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="size-4" />
                    <span className="text-sm">{Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}</span>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{questionsList[currentQuestion]}</CardTitle>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline">{selectedSkill}</Badge>
                  <Badge variant="outline">{selectedLevel}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Answer</label>
                  <Textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer here or use voice input..."
                    rows={8}
                    disabled={showFeedback}
                  />
                  <p className="text-xs text-gray-500">
                    💡 Tip: Structure your answer with clear points and examples
                  </p>
                </div>

                {!showFeedback ? (
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={submitAnswer}
                    disabled={!answer.trim()}
                  >
                    Submit Answer
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <Card className="border-blue-200 bg-blue-50">
                      <CardHeader>
                        <CardTitle className="text-base">AI Feedback</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{evaluation?.detailedFeedback}</p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Technical Score</p>
                            <div className="flex items-baseline gap-2">
                              <span className="text-3xl">{evaluation?.technicalScore}</span>
                              <span className="text-sm text-gray-600">/10</span>
                            </div>
                            <Progress value={evaluation?.technicalScore * 10} className="mt-2 h-2" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Communication</p>
                            <div className="flex items-baseline gap-2">
                              <span className="text-3xl">{evaluation?.communicationScore}</span>
                              <span className="text-sm text-gray-600">/10</span>
                            </div>
                            <Progress value={evaluation?.communicationScore * 10} className="mt-2 h-2" />
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-2 text-green-700">✓ Strengths</p>
                          <ul className="text-xs space-y-1 text-gray-700">
                            {evaluation?.strengths.map((strength, index) => (
                              <li key={index}>• {strength}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-2 text-orange-700">⚡ Areas to Improve</p>
                          <ul className="text-xs space-y-1 text-gray-700">
                            {evaluation?.improvements.map((area, index) => (
                              <li key={index}>• {area}</li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setShowFeedback(false)}>
                        <RotateCcw className="size-4 mr-2" />
                        Retry Question
                      </Button>
                      <Button 
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={nextQuestion}
                      >
                        {currentQuestion < questionsList.length - 1 ? (
                          <>
                            Next Question
                            <ChevronRight className="size-4 ml-2" />
                          </>
                        ) : (
                          'Finish Interview'
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}