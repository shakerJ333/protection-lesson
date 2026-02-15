
export interface Scenario {
  id: number;
  text: string;
  options: string[];
  correctIndex?: number;
  feedback?: string;
}

export interface Concept {
  id: string;
  title: string;
  titleEn: string;
  definition: string;
  example: string;
  efficiency: number; // 1-5
  feasibility: number; // 1-5
  ethicsScore: number; // 1-5 for visualization
  ethics: string;
  icon: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: number;
  detailedExplanation: {
    correct: string;
    incorrect: string;
  };
}
