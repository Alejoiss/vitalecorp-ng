import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ProdutosPorCulturaComponent } from './produtos-por-cultura.component';

describe('ProdutosPorCulturaComponent', () => {
  let component: ProdutosPorCulturaComponent;
  let fixture: ComponentFixture<ProdutosPorCulturaComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ProdutosPorCulturaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProdutosPorCulturaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
