
export interface NavLink {
  label: string;
  path: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}

export interface AcademicSection {
  title: string;
  board: string;
  description: string;
  features: string[];
  image: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}
