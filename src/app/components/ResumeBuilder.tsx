import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Sparkles, Download, Save, FileText, User, Briefcase, GraduationCap } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const templates = [
  { id: 'classic', name: 'Classic ATS Resume' },
  { id: 'modern', name: 'Modern Professional' },
  { id: 'fresher', name: 'Fresher Template' }
];

export function ResumeBuilder() {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    skills: [] as string[],
    education: [{ degree: '', college: '', year: '' }],
    experience: [{ title: '', company: '', duration: '', description: '' }],
    projects: [{ title: '', technologies: '', description: '' }],
    certifications: [] as string[]
  });

  const generateAISummary = () => {
    const aiSummary = "Results-driven Computer Science graduate with strong expertise in full-stack development and data structures. Proven ability to build scalable applications using modern technologies. Passionate about solving complex problems and eager to contribute to innovative projects.";
    setResumeData({ ...resumeData, summary: aiSummary });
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
            <span className="text-gray-600">Resume Builder</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/dashboard')}>
              <Save className="size-4 mr-2" />
              Save
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Download className="size-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6 max-w-7xl">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Panel - Sections */}
          <div className="col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Resume Sections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">
                  <User className="size-4 mr-2" />
                  Personal Info
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="size-4 mr-2" />
                  Summary
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Sparkles className="size-4 mr-2" />
                  Skills
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <GraduationCap className="size-4 mr-2" />
                  Education
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Briefcase className="size-4 mr-2" />
                  Experience
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="size-4 mr-2" />
                  Projects
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="size-4 mr-2" />
                  Certifications
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="size-4 mr-2" />
                  Achievements
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="size-4 mr-2" />
                  Languages
                </Button>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-sm">Templates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {templates.map(template => (
                  <Button
                    key={template.id}
                    variant={selectedTemplate === template.id ? 'default' : 'outline'}
                    className="w-full"
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    {template.name}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Center Panel - Form */}
          <div className="col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Professional Summary</CardTitle>
                <CardDescription>Write a compelling summary or let AI help you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Summary</Label>
                    <Button size="sm" variant="outline" onClick={generateAISummary}>
                      <Sparkles className="size-4 mr-2" />
                      Generate AI Summary
                    </Button>
                  </div>
                  <Textarea
                    value={resumeData.summary}
                    onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                    placeholder="Write a brief professional summary..."
                    rows={6}
                  />
                  <p className="text-xs text-gray-500">Character count: {resumeData.summary.length}/300</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                  <p className="text-sm">💡 AI Tips:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Use action verbs like "developed", "managed", "implemented"</li>
                    <li>• Quantify achievements with numbers and percentages</li>
                    <li>• Keep it concise (3-4 lines maximum)</li>
                    <li>• Focus on skills relevant to the job</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <Label>Technical Skills</Label>
                  <Input placeholder="Add a skill and press Enter" />
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge>JavaScript</Badge>
                    <Badge>React</Badge>
                    <Badge>Node.js</Badge>
                    <Badge>Python</Badge>
                    <Badge>SQL</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Education</Label>
                  <Input placeholder="Degree" />
                  <Input placeholder="College/University" />
                  <Input placeholder="Year" />
                </div>

                <div className="space-y-2">
                  <Label>Projects</Label>
                  <Input placeholder="Project Title" />
                  <Input placeholder="Technologies Used" />
                  <Textarea placeholder="Project Description" rows={3} />
                  <Button variant="outline" size="sm">+ Add Another Project</Button>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => navigate('/dashboard')}>
                  Save & Continue to Mock Interview
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Preview */}
          <div className="col-span-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Live Preview</CardTitle>
                <CardDescription>ATS-Friendly Format</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[700px] border rounded-lg p-6 bg-white">
                  <div className="space-y-4 text-sm">
                    <div className="text-center border-b pb-4">
                      <h2 className="text-xl mb-1">JOHN DOE</h2>
                      <p className="text-gray-600 text-xs">john@example.com | +1 555-000-0000 | New York, NY</p>
                    </div>

                    {resumeData.summary && (
                      <div>
                        <h3 className="font-semibold text-sm mb-2">PROFESSIONAL SUMMARY</h3>
                        <p className="text-xs leading-relaxed text-gray-700">{resumeData.summary}</p>
                      </div>
                    )}

                    <div>
                      <h3 className="font-semibold text-sm mb-2">TECHNICAL SKILLS</h3>
                      <p className="text-xs text-gray-700">JavaScript, React, Node.js, Python, SQL, Git, MongoDB, AWS</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-sm mb-2">EDUCATION</h3>
                      <div className="text-xs space-y-1">
                        <p className="font-medium">Bachelor of Technology in Computer Science</p>
                        <p className="text-gray-600">ABC University | 2021 - 2025 | CGPA: 8.5/10</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-sm mb-2">PROJECTS</h3>
                      <div className="space-y-3 text-xs">
                        <div>
                          <p className="font-medium">E-Commerce Platform</p>
                          <p className="text-gray-600">React, Node.js, MongoDB</p>
                          <p className="text-gray-700 leading-relaxed">Developed a full-stack e-commerce application with user authentication, product management, and payment integration. Implemented RESTful APIs and optimized database queries for better performance.</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-sm mb-2">CERTIFICATIONS</h3>
                      <ul className="text-xs text-gray-700 space-y-1">
                        <li>• AWS Certified Cloud Practitioner</li>
                        <li>• Meta Front-End Developer Professional Certificate</li>
                      </ul>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}