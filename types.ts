export type ViewMode = 'student' | 'creator';
export type CourseViewType = 'introduction' | 'outline' | 'modules';

export type ActionType = 'quiz' | 'assignment' | 'notes' | 'flashcards' | 'ppt' | 'slides' | 'video' | 'read_lesson';

export interface Action {
  label: string;
  icon: React.ElementType;
  type: ActionType;
}

export interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Quiz {
  title: string;
  questions: Question[];
  moduleId?: string; // Used to identify which module to mark as complete
}

export interface Assignment {
  title: string;
  instructions: string;
  example?: string;
  moduleId?: string; // Used to identify which module to mark as complete
}

export interface Video {
    url: string;
    subtitlesUrl?: string;
}

export interface Module {
  id: string;
  title: string;
  video?: Video;
  content: {
    description: string;
    points: string[];
    successStories?: string[];
  };
  actions: Action[];
  images?: string[];
  quiz?: Quiz;
  assignment?: Assignment;
  detailedContent?: string;
  completed: boolean;
}

export interface CourseDay {
  day: number;
  isBonus?: boolean;
  title: string;
  subtitle: string;
  progress: number;
  progressText?: string; 
  modules: Module[];
}

export interface SidebarLink {
  name: string;
  icon: React.ElementType;
}

export interface Introduction {
  title: string;
  p1: string;
  whyTitle: string;
  points: string[];
  storyTitle: string;
  storyP1: string;
}

export interface Course {
  introduction: Introduction;
  days: CourseDay[];
}

// Props for EditableField component
export interface EditableFieldProps {
  value: string;
  onChange: (value: string) => void;
  viewMode: ViewMode;
  tagName?: keyof JSX.IntrinsicElements;
  className?: string;
  placeholder?: string;
}

export interface SidebarProps {
  courseDays: CourseDay[];
  currentDayIndex: number;
  setCurrentDayIndex: React.Dispatch<React.SetStateAction<number>>;
  currentView: CourseViewType;
  setCurrentView: React.Dispatch<React.SetStateAction<CourseViewType>>;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  viewMode: ViewMode;
  onSave: () => void;
  onUndo: () => void;
  onLogout: () => void;
}