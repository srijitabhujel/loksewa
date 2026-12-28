import {
  BookOpen,
  Brain,
  Calculator,
  FlaskConical,
  Globe,
  Landmark,
  Monitor,
  Mountain,
  Newspaper,
  Scale,
} from 'lucide-react';

interface SubjectIconProps {
  name: string;
  className?: string;
}

export function SubjectIcon({ name, className = 'h-5 w-5' }: SubjectIconProps) {
  switch (name) {
    case 'Brain':
      return <Brain className={className} strokeWidth={1.75} />;
    case 'Landmark':
      return <Landmark className={className} strokeWidth={1.75} />;
    case 'Mountain':
      return <Mountain className={className} strokeWidth={1.75} />;
    case 'Scale':
      return <Scale className={className} strokeWidth={1.75} />;
    case 'Globe':
      return <Globe className={className} strokeWidth={1.75} />;
    case 'Calculator':
      return <Calculator className={className} strokeWidth={1.75} />;
    case 'FlaskConical':
      return <FlaskConical className={className} strokeWidth={1.75} />;
    case 'BookOpen':
      return <BookOpen className={className} strokeWidth={1.75} />;
    case 'Monitor':
      return <Monitor className={className} strokeWidth={1.75} />;
    case 'Newspaper':
      return <Newspaper className={className} strokeWidth={1.75} />;
    default:
      return <BookOpen className={className} strokeWidth={1.75} />;
  }
}
