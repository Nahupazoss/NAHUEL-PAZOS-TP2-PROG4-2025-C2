import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerPublicacionModal } from './ver-publicacion-modal';

describe('VerPublicacionModal', () => {
  let component: VerPublicacionModal;
  let fixture: ComponentFixture<VerPublicacionModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerPublicacionModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerPublicacionModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
