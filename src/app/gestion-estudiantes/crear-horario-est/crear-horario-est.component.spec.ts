import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearHorarioEstComponent } from './crear-horario-est.component';

describe('CrearHorarioEstComponent', () => {
  let component: CrearHorarioEstComponent;
  let fixture: ComponentFixture<CrearHorarioEstComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearHorarioEstComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearHorarioEstComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
