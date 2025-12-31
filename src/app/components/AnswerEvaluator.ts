// Answer Evaluation Engine
export interface EvaluationResult {
  technicalScore: number;
  communicationScore: number;
  strengths: string[];
  improvements: string[];
  detailedFeedback: string;
}

interface QuestionContext {
  question: string;
  keywords: string[];
  expectedPoints: string[];
  domain: string;
}

// Question database with evaluation criteria
export const questionDatabase: Record<string, QuestionContext> = {
  // JavaScript Questions
  "What is the difference between let, const, and var in JavaScript?": {
    question: "What is the difference between let, const, and var in JavaScript?",
    keywords: ["scope", "hoisting", "block", "reassign", "temporal dead zone", "global", "function"],
    expectedPoints: ["var is function-scoped", "let and const are block-scoped", "const cannot be reassigned", "hoisting behavior"],
    domain: "javascript"
  },
  "Explain the event loop in JavaScript and how async/await works": {
    question: "Explain the event loop in JavaScript and how async/await works",
    keywords: ["call stack", "callback queue", "event loop", "promise", "async", "await", "non-blocking", "microtask", "macrotask"],
    expectedPoints: ["event loop processes callbacks", "async/await is syntactic sugar for promises", "non-blocking execution"],
    domain: "javascript"
  },
  
  // OOP Questions
  "Explain the concept of Object-Oriented Programming": {
    question: "Explain the concept of Object-Oriented Programming",
    keywords: ["encapsulation", "inheritance", "polymorphism", "abstraction", "class", "object", "method"],
    expectedPoints: ["four pillars of OOP", "real-world modeling", "code reusability"],
    domain: "programming"
  },
  
  // Database Questions
  "What is a database and why do we need it?": {
    question: "What is a database and why do we need it?",
    keywords: ["data", "storage", "persistence", "organized", "query", "CRUD", "structure", "management"],
    expectedPoints: ["persistent data storage", "data organization", "efficient retrieval"],
    domain: "database"
  },
  "How does indexing improve database performance?": {
    question: "How does indexing improve database performance?",
    keywords: ["index", "search", "performance", "tree", "lookup", "query", "optimization", "B-tree"],
    expectedPoints: ["faster data retrieval", "trade-offs with write operations", "index structure"],
    domain: "database"
  },
  
  // Design Principles
  "What are the SOLID principles in software development?": {
    question: "What are the SOLID principles in software development?",
    keywords: ["single responsibility", "open-closed", "liskov substitution", "interface segregation", "dependency inversion"],
    expectedPoints: ["all 5 principles", "maintainability", "scalability"],
    domain: "programming"
  },
  
  // Web Development
  "Describe the difference between HTML and CSS": {
    question: "Describe the difference between HTML and CSS",
    keywords: ["structure", "styling", "markup", "presentation", "content", "layout", "semantic"],
    expectedPoints: ["HTML for structure", "CSS for styling", "separation of concerns"],
    domain: "web"
  },
  "Describe RESTful API design principles": {
    question: "Describe RESTful API design principles",
    keywords: ["REST", "HTTP", "stateless", "resource", "endpoint", "GET", "POST", "PUT", "DELETE", "JSON"],
    expectedPoints: ["stateless communication", "resource-based URLs", "HTTP methods"],
    domain: "web"
  },
  
  // Behavioral Questions
  "What is your greatest strength and how does it help in software development?": {
    question: "What is your greatest strength and how does it help in software development?",
    keywords: ["problem-solving", "collaboration", "learning", "attention to detail", "communication", "example"],
    expectedPoints: ["specific strength mentioned", "concrete example", "relevance to development"],
    domain: "behavioral"
  },
  "Tell me about a challenging project you worked on and how you overcame obstacles": {
    question: "Tell me about a challenging project you worked on and how you overcame obstacles",
    keywords: ["project", "challenge", "solution", "obstacle", "learned", "team", "result", "approach"],
    expectedPoints: ["specific project mentioned", "clear challenge described", "solution explained", "outcome shared"],
    domain: "behavioral"
  }
};

export function evaluateAnswer(question: string, answer: string): EvaluationResult {
  const questionContext = questionDatabase[question];
  
  if (!questionContext) {
    // Fallback for unknown questions
    return getBasicEvaluation(answer);
  }

  const answerLower = answer.toLowerCase();
  const wordCount = answer.trim().split(/\s+/).length;
  
  // Initialize scores
  let technicalScore = 0;
  let communicationScore = 0;
  const strengths: string[] = [];
  const improvements: string[] = [];
  
  // 1. LENGTH EVALUATION
  if (wordCount < 20) {
    technicalScore += 2;
    communicationScore += 3;
    improvements.push("Provide more detailed explanations");
    improvements.push("Expand on your answer with examples");
  } else if (wordCount < 50) {
    technicalScore += 5;
    communicationScore += 5;
    improvements.push("Consider adding more depth to your explanation");
  } else if (wordCount < 100) {
    technicalScore += 7;
    communicationScore += 7;
    strengths.push("Good answer length");
  } else if (wordCount < 200) {
    technicalScore += 8;
    communicationScore += 8;
    strengths.push("Comprehensive and detailed response");
  } else {
    technicalScore += 7;
    communicationScore += 7;
    strengths.push("Detailed explanation provided");
    improvements.push("Try to be more concise while maintaining key points");
  }
  
  // 2. KEYWORD MATCHING (Technical Content)
  const keywordsFound = questionContext.keywords.filter(keyword => 
    answerLower.includes(keyword.toLowerCase())
  );
  
  const keywordScore = (keywordsFound.length / questionContext.keywords.length) * 3;
  technicalScore += keywordScore;
  
  if (keywordsFound.length >= questionContext.keywords.length * 0.7) {
    strengths.push("Strong technical terminology usage");
    strengths.push("Good coverage of key concepts");
  } else if (keywordsFound.length >= questionContext.keywords.length * 0.4) {
    strengths.push("Decent understanding of concepts");
    improvements.push(`Consider mentioning: ${questionContext.keywords.slice(0, 3).join(", ")}`);
  } else {
    improvements.push("Include more technical terms and concepts");
    improvements.push(`Key topics to cover: ${questionContext.keywords.slice(0, 3).join(", ")}`);
  }
  
  // 3. STRUCTURE EVALUATION
  const hasExamples = /example|for instance|such as|like|e\.g\./i.test(answer);
  const hasBulletPoints = /\n\s*[-•*]\s/g.test(answer) || /\d+\.\s/g.test(answer);
  const hasCodeSnippet = /```|`[^`]+`/g.test(answer);
  const hasMultipleParagraphs = answer.split('\n\n').length > 1;
  
  if (hasExamples) {
    communicationScore += 1;
    strengths.push("Provided relevant examples");
  } else if (questionContext.domain !== "behavioral") {
    improvements.push("Add practical examples to illustrate concepts");
  }
  
  if (hasBulletPoints) {
    communicationScore += 0.5;
    strengths.push("Well-structured with clear points");
  }
  
  if (hasCodeSnippet && questionContext.domain !== "behavioral") {
    technicalScore += 0.5;
    strengths.push("Included code examples");
  }
  
  if (hasMultipleParagraphs) {
    communicationScore += 0.5;
  }
  
  // 4. DOMAIN-SPECIFIC EVALUATION
  if (questionContext.domain === "behavioral") {
    // STAR method check for behavioral questions
    const hasSituation = /when|situation|time|project|experience/i.test(answer);
    const hasTask = /task|responsibility|goal|objective/i.test(answer);
    const hasAction = /did|implemented|created|solved|approached/i.test(answer);
    const hasResult = /result|outcome|learned|achieved|success/i.test(answer);
    
    const starCount = [hasSituation, hasTask, hasAction, hasResult].filter(Boolean).length;
    technicalScore += starCount * 1.5;
    
    if (starCount >= 3) {
      strengths.push("Good use of STAR method structure");
    } else {
      improvements.push("Use STAR method: Situation, Task, Action, Result");
    }
  } else {
    // Technical question evaluation
    const hasComparison = /versus|vs|compared to|difference|while/i.test(answer);
    const hasAdvantage = /advantage|benefit|pros|strength/i.test(answer);
    const hasDisadvantage = /disadvantage|limitation|cons|drawback/i.test(answer);
    
    if (hasComparison) {
      technicalScore += 0.5;
    }
    
    if (hasAdvantage || hasDisadvantage) {
      strengths.push("Discussed trade-offs and considerations");
      technicalScore += 0.5;
    }
  }
  
  // 5. CLARITY AND COHERENCE
  const sentences = answer.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const avgSentenceLength = wordCount / Math.max(sentences.length, 1);
  
  if (avgSentenceLength > 5 && avgSentenceLength < 25) {
    communicationScore += 1;
    strengths.push("Clear and readable sentence structure");
  } else if (avgSentenceLength >= 25) {
    improvements.push("Break down complex sentences for better clarity");
  }
  
  // Cap scores at 10
  technicalScore = Math.min(Math.round(technicalScore * 10) / 10, 10);
  communicationScore = Math.min(Math.round(communicationScore * 10) / 10, 10);
  
  // Generate detailed feedback
  const detailedFeedback = generateDetailedFeedback(
    questionContext,
    keywordsFound,
    wordCount,
    technicalScore,
    communicationScore
  );
  
  // Ensure we have at least some feedback
  if (strengths.length === 0) {
    strengths.push("Attempted to answer the question");
  }
  
  if (improvements.length === 0) {
    improvements.push("Continue practicing to improve further");
  }
  
  return {
    technicalScore,
    communicationScore,
    strengths: strengths.slice(0, 4), // Limit to 4 strengths
    improvements: improvements.slice(0, 4), // Limit to 4 improvements
    detailedFeedback
  };
}

function generateDetailedFeedback(
  context: QuestionContext,
  keywordsFound: string[],
  wordCount: number,
  techScore: number,
  commScore: number
): string {
  let feedback = "";
  
  if (techScore >= 8 && commScore >= 8) {
    feedback = `Excellent response! You demonstrated strong understanding of ${context.domain} concepts with clear communication. `;
  } else if (techScore >= 6 && commScore >= 6) {
    feedback = `Good answer! You covered the main points about ${context.question.toLowerCase()}. `;
  } else if (techScore >= 4 || commScore >= 4) {
    feedback = `Decent attempt. You showed some understanding but there's room for improvement. `;
  } else {
    feedback = `Your answer needs more depth. Focus on understanding the core concepts. `;
  }
  
  if (keywordsFound.length > 0) {
    feedback += `You correctly mentioned: ${keywordsFound.slice(0, 3).join(", ")}. `;
  }
  
  if (wordCount < 30) {
    feedback += "Try to elaborate more on your points. ";
  }
  
  return feedback.trim();
}

function getBasicEvaluation(answer: string): EvaluationResult {
  const wordCount = answer.trim().split(/\s+/).length;
  
  let techScore = 5;
  let commScore = 5;
  
  if (wordCount > 50) {
    techScore += 2;
    commScore += 2;
  }
  if (wordCount > 100) {
    techScore += 1;
    commScore += 1;
  }
  
  return {
    technicalScore: Math.min(techScore, 10),
    communicationScore: Math.min(commScore, 10),
    strengths: ["Provided an answer to the question"],
    improvements: ["Add more specific technical details", "Include examples to support your points"],
    detailedFeedback: "Your answer shows understanding. Consider adding more depth and examples."
  };
}
