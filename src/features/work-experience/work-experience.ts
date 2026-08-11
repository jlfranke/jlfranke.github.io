import { Component, inject, OnInit, signal } from '@angular/core';
import { ResumeService } from '../../core/services/resume-service';
import { WorkExperienceItem, Resume } from '../../types/resume';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-work-experience',
  imports: [NgClass],
  templateUrl: './work-experience.html',
})
export class WorkExperience implements OnInit {
  private resumeService = inject(ResumeService);
  protected experience = signal<ReadonlyArray<WorkExperienceItem> | null>(null);

  ngOnInit(): void {
    this.resumeService.fetchResume().subscribe({
      next: (data: Resume) => {
        this.experience.set(data.workExperience);
      },
    });
  }
}
