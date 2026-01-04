import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { ProjectComponent } from './project.component';

describe('ProjectComponent', () => {
  let component: ProjectComponent;
  let fixture: ComponentFixture<ProjectComponent>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ProjectComponent,
        HttpClientTestingModule,
        RouterTestingModule
      ],
    })
    .compileComponents();

    router = TestBed.inject(Router);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  const setupComponent = () => {
    fixture = TestBed.createComponent(ProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };

  it('should create', () => {
    localStorage.setItem('token', 'fake-jwt');
    setupComponent();
    httpMock.expectOne('http://localhost:3000/projects').flush([]);
    expect(component).toBeTruthy();
  });

  it('should fetch and render projects when token exists', () => {
    localStorage.setItem('token', 'fake-jwt');
    setupComponent();

    const req = httpMock.expectOne('http://localhost:3000/projects');
    expect(req.request.headers.get('Authorization')).toBe('Bearer fake-jwt');

    const mockProjects = [
      { id: 1, name: 'Project One' },
      { id: 2, name: 'Project Two' }
    ];
    req.flush(mockProjects);
    fixture.detectChanges();

    expect(component.projects).toEqual(mockProjects);
    expect(component.errorMessage).toBe('');

    const compiled = fixture.nativeElement as HTMLElement;
    const renderedProjects = Array.from(compiled.querySelectorAll('li')).map(li => li.textContent?.trim());
    expect(renderedProjects).toEqual(['Project One', 'Project Two']);
  });

  it('should redirect to login when token is missing', () => {
    const navigateSpy = spyOn(router, 'navigate');

    setupComponent();

    expect(component.errorMessage).toBe('You need to log in to view projects.');
    expect(navigateSpy).toHaveBeenCalledWith(['/login']);
  });
});
