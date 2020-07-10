import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalRepresentanteComponent } from './modal-representante.component';

describe('ModalRepresentanteComponent', () => {
  let component: ModalRepresentanteComponent;
  let fixture: ComponentFixture<ModalRepresentanteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalRepresentanteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalRepresentanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
