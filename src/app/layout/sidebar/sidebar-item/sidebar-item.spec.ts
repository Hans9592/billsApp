import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SidebarItem } from './sidebar-item';

describe('SidebarItem', () => {
  let component: SidebarItem;
  let fixture: ComponentFixture<SidebarItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarItem],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarItem);
    component = fixture.componentInstance;
    component.icon = 'icons/bill.svg';
    component.route = '/bills';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the icon', () => {
    const img = fixture.nativeElement.querySelector('img');

    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toBe('icons/bill.svg');
  });
});