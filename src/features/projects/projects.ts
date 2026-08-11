import { Component, inject, OnInit, signal } from '@angular/core';
import { ResumeService } from '../../core/services/resume-service';
import { ContactInfo, ProjectItem, Resume } from '../../types/resume';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
})
export class Projects implements OnInit {
  private resumeService = inject(ResumeService);
  protected contactInfo = signal<ContactInfo | null>(null);
  protected projects = signal<ReadonlyArray<ProjectItem> | null>(null);

  ngOnInit(): void {
    this.resumeService.fetchResume().subscribe({
      next: (data: Resume) => {
        this.contactInfo.set(data.profile.contactInfo);
        this.projects.set(data.projects);
      },
    });
  }
}
