import { Component, inject, OnInit, signal } from '@angular/core';
import { ResumeService } from '../../core/services/resume-service';
import { Resume, SkillsSection } from '../../types/resume';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
})
export class Skills implements OnInit {
  private resumeService = inject(ResumeService);
  protected skills = signal<SkillsSection | null>(null);

  ngOnInit(): void {
    this.resumeService.fetchResume().subscribe({
      next: (data: Resume) => {
        this.skills.set(data.skills);
      },
    });
  }
}
