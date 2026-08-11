// Profile Section
export interface ContactInfo {
  email: string;
  address: string;
  linkedIn: string;
  gitHub: string;
}

export interface ProfileSection {
  name: string;
  header: string;
  intro: string;
  contactInfo: ContactInfo;
  hobbies: ReadonlyArray<string>;
}

// Education Section
export interface ProfessionalDevelopmentItem {
  title: string;
  site: string;
  completed: string;
  skills: string;
  application: string;
  certificate: string;
}

export interface UniversityItem {
  schoolName: string;
  degree: string;
  address: string;
  endDate: string;
  startDate: string;
  gpa: number;
}

export interface EducationSection {
  university: ReadonlyArray<UniversityItem>;
  professionalDevelopment: ReadonlyArray<ProfessionalDevelopmentItem>;
}

// Skills Section
export interface TechincalSkills {
  programming: ReadonlyArray<string>;
  database: ReadonlyArray<string>;
  versionControl: ReadonlyArray<string>;
  applications: ReadonlyArray<string>;
}

export interface SkillsSection {
  technical: TechincalSkills;
  miscellaneous: ReadonlyArray<string>;
}

// Work Experience Section
export interface PositionItem {
  title: string;
  startDate: string;
  endDate: string;
}

export interface WorkExperienceItem {
  company: string;
  location: string;
  position: ReadonlyArray<PositionItem>;
  responsibilities: ReadonlyArray<string>;
}

// Projects Section
export interface ProjectItem {
  title: string;
  description: string;
  type: string;
  url: string;
  repository: string;
}

export interface Resume {
  profile: ProfileSection;
  education: EducationSection;
  skills: SkillsSection;
  workExperience: ReadonlyArray<WorkExperienceItem>;
  projects: ReadonlyArray<ProjectItem>;
}
