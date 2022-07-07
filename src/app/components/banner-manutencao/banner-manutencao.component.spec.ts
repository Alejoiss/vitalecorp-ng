import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BannerManutencaoComponent } from './banner-manutencao.component';

describe('BannerManutencaoComponent', () => {
  let component: BannerManutencaoComponent;
  let fixture: ComponentFixture<BannerManutencaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BannerManutencaoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BannerManutencaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
