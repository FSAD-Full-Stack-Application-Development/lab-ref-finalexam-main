import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

type Project = {
  id: number;
  name: string;
};

@Component({
  selector: 'app-project',
  imports: [CommonModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent implements OnInit {
  name: string = 'puskar'
  shouldBeTrue = false
  message = 'Default message. Nothing here'
  isLoggedIn = false
  students: Array<string> = ["John", "Mary"]
  projects: any = []
  errorMessage = '';

  constructor(private router: Router, private http: HttpClient) {}

 ngOnInit(): void {
  this.fetchProjects();
 }

 onButtonClick() {
  this.message = 'Message has been changed'
 }

fetchProjects() {
  const token = localStorage.getItem('token');

  if (!token) {
    this.errorMessage = 'You need to log in to view projects.';
    this.router.navigate(['/login']);
    return;
  }

  this.http.get<Project[]>('http://localhost:3000/projects', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).subscribe({
    next: (projects) => {
      this.projects = projects;
      this.errorMessage = '';
    },
    error: (err) => {
      this.errorMessage = err?.error?.error || 'Error fetching projects';
      console.error('Error fetching projects', err);
    }
  });
}

}
