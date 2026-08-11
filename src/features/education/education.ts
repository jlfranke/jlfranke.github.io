import { Component, inject, OnInit, signal } from '@angular/core';
import { ResumeService } from '../../core/services/resume-service';
import { EducationSection, Resume } from '../../types/resume';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
})
export class Education implements OnInit {
  private resumeService = inject(ResumeService);
  protected education = signal<EducationSection | null>(null);

  ngOnInit(): void {
    this.resumeService.fetchResume().subscribe({
      next: (data: Resume) => {
        this.education.set(data.education);
      },
    });
  }
}
