import { Routes } from '@angular/router';
import { Home } from '../features/home/home';
import { Profile } from '../features/profile/profile';
import { Education } from '../features/education/education';
import { Skills } from '../features/skills/skills';
import { WorkExperience } from '../features/work-experience/work-experience';
import { Projects } from '../features/projects/projects';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'profile', component: Profile },
  { path: 'education', component: Education },
  { path: 'skills', component: Skills },
  { path: 'work-experience', component: WorkExperience },
  { path: 'projects', component: Projects },
];
