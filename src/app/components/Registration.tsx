import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

const skills = ['Java', 'Python', 'Web Development', 'AI/ML', 'DBMS', 'DSA', 'React', 'Node.js'];
const interests = ['Backend Development', 'Frontend Development', 'Full Stack', 'AI/ML', 'Data Science', 'DevOps'];

export function Registration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    selectedSkills: [] as string[],
    selectedInterests: [] as string[],
    experienceLevel: 'student',
    degree: '',
    college: '',
    graduationYear: ''
  });

  const progress = (step / 3) * 100;

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter(s => s !== skill)
        : [...prev.selectedSkills, skill]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      selectedInterests: prev.selectedInterests.includes(interest)
        ? prev.selectedInterests.filter(i => i !== interest)
        : [...prev.selectedInterests, interest]
    }));
  };

  const handleSubmit = () => {
    // Store user data and navigate to resume builder
    localStorage.setItem('skillforgeUser', JSON.stringify(formData));
    navigate('/resume-builder');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <header className="border-b bg-white">
        <div className="container mx-auto px-6 py-4 max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="size-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white">SF</span>
            </div>
            <span className="text-2xl">SkillForge AI</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Create Your Profile</h1>
          <p className="text-gray-600">Step {step} of 3</p>
          <Progress value={progress} className="mt-4 h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && 'Personal Information'}
              {step === 2 && 'Skills & Interests'}
              {step === 3 && 'Education Details'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Tell us about yourself'}
              {step === 2 && 'Select your technical skills and career interests'}
              {step === 3 && 'Add your educational background'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-3">
                  <Label>Skills (Select multiple)</Label>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant={formData.selectedSkills.includes(skill) ? 'default' : 'outline'}
                        className={`cursor-pointer ${formData.selectedSkills.includes(skill) ? 'bg-blue-600' : ''}`}
                        onClick={() => handleSkillToggle(skill)}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <Label>Career Interests (Select multiple)</Label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <Badge
                        key={interest}
                        variant={formData.selectedInterests.includes(interest) ? 'default' : 'outline'}
                        className={`cursor-pointer ${formData.selectedInterests.includes(interest) ? 'bg-green-600' : ''}`}
                        onClick={() => handleInterestToggle(interest)}
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <Label>Experience Level</Label>
                  <RadioGroup value={formData.experienceLevel} onValueChange={(value) => setFormData({ ...formData, experienceLevel: value })}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="student" id="student" />
                      <Label htmlFor="student" className="cursor-pointer">Student</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="fresher" id="fresher" />
                      <Label htmlFor="fresher" className="cursor-pointer">Fresher (0-1 years)</Label>
                    </div>
                  </RadioGroup>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="degree">Degree *</Label>
                  <Input
                    id="degree"
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    placeholder="B.Tech in Computer Science"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="college">College/University *</Label>
                  <Input
                    id="college"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    placeholder="ABC University"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graduationYear">Graduation Year *</Label>
                  <Input
                    id="graduationYear"
                    value={formData.graduationYear}
                    onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                    placeholder="2025"
                  />
                </div>
              </>
            )}

            <div className="flex gap-3 pt-6">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Previous
                </Button>
              )}
              {step < 3 ? (
                <Button className="bg-blue-600 hover:bg-blue-700 ml-auto" onClick={() => setStep(step + 1)}>
                  Next
                </Button>
              ) : (
                <Button className="bg-blue-600 hover:bg-blue-700 ml-auto" onClick={handleSubmit}>
                  Continue to Resume Builder
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
