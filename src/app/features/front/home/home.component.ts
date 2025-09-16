import { Component } from '@angular/core';
import {ExpertService} from "../../../core/services/expert.service";
import {Expert} from "../../../core/models/expert";
import { DomaineService } from '../../../core/services/domaine.service';
import { domaineResponse } from '../../../core/models/domaine-response';
import { Router } from '@angular/router';
import { recommendationRequest } from '../../../core/models/recommendation-request';
import { expertOut } from '../../../core/models/expert-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  experts: Expert[];
  domaines: domaineResponse[] = [];
  isAuthenticated: boolean = false;
  problemDescription: string = '';

  constructor(
    private expertService: ExpertService,
    private domaineService: DomaineService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Just set the page and size statically here
    const page = 0;
    const size = 6;
    this.isAuthenticatedd();
    this.expertService.getExperts(page, size).subscribe({
      next: (response) => {
        this.experts = response.content;
      },
      error: (err) => {
        console.error('Failed to load homepage experts', err);
      }
    });
    this.domaineService.getDomaines().subscribe({
      next: (response: any) => {
        // response can be array or paginated, adapt as needed
        this.domaines = Array.isArray(response) ? response : response.content;
      },
      error: (err) => {
        console.error('Failed to load domaines', err);
      }
    });
  }

  viewProfile(expert: Expert) {
    localStorage.setItem('selectedExpertEmail', expert.email);
    this.router.navigate(['/expertDetails']);
  }

  isAuthenticatedd() {
    if (localStorage.getItem('token') !== null) {
      this.isAuthenticated = true;
    }
    return this.isAuthenticated;
  }
}
