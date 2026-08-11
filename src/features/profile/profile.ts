import { Component, inject, OnInit, signal } from '@angular/core';
import { ResumeService } from '../../core/services/resume-service';
import { ProfileSection, Resume } from '../../types/resume';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  private resumeService = inject(ResumeService);
  protected profile = signal<ProfileSection | null>(null);

  ngOnInit(): void {
    this.resumeService.fetchResume().subscribe({
      next: (data: Resume) => {
        this.profile.set(data.profile);
      },
    });
  }
}
