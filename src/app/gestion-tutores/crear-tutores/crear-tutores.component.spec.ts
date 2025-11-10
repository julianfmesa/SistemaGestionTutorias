import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearTutoresComponent } from './crear-tutores.component';

describe('CrearTutoresComponent', () => {
  let component: CrearTutoresComponent;
  let fixture: ComponentFixture<CrearTutoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearTutoresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearTutoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
