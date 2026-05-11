import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { AuthService } from '../../services/auth';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let userAuth: AuthService;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    userAuth = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a h2 with text "Iniciar sesión"', () => {
    const h2 = fixture.nativeElement.querySelector('h2');
    expect(h2).toBeTruthy();
    expect(h2.textContent).toEqual('Iniciar sesión');
  });

  it('should welcome "hans95"', async () => {
    userAuth.login('hans95', '12345').subscribe();

    const req = httpTesting.expectOne('http://localhost:5000/login');
    req.flush('Login successful');
    await fixture.whenStable();
    expect(userAuth.currentUser()).toEqual('hans95');
  });

});
