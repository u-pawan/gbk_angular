import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
    let component: NavbarComponent;
    let fixture: ComponentFixture<NavbarComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [NavbarComponent]
        });
        fixture = TestBed.createComponent(NavbarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize with mobile menu closed', () => {
        expect(component.isMobileMenuOpen).toBe(false);
    });

    it('should toggle mobile menu when toggleMobileMenu is called', () => {
        expect(component.isMobileMenuOpen).toBe(false);

        component.toggleMobileMenu();
        expect(component.isMobileMenuOpen).toBe(true);

        component.toggleMobileMenu();
        expect(component.isMobileMenuOpen).toBe(false);
    });
});
