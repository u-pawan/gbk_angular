import { Component, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-custom',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './custom.component.html',
    styleUrls: ['./custom.component.css']
})
export class CustomComponent implements AfterViewInit {
    customForm: FormGroup;

    constructor(private fb: FormBuilder) {
        this.customForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            message: ['']
        });
    }

    ngAfterViewInit(): void {
        // Animate custom section heading on scroll
        gsap.from("#custom h2", {
            scrollTrigger: "#custom",
            x: -50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    }

    onSubmit(): void {
        if (this.customForm.valid) {
            alert('We have received your request! We will stitch something beautiful.');
            this.customForm.reset();
        }
    }
}
