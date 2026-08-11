import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Resume } from '../../types/resume';

@Service()
export class ResumeService {
  private http = inject(HttpClient);

  fetchResume() {
    return this.http.get<Resume>('assets/resume.json');
  }
}
