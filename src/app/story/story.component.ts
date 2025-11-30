import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-story',
    standalone: true,
    templateUrl: './story.component.html',
    styleUrls: ['./story.component.css']
})
export class StoryComponent implements AfterViewInit {

    ngAfterViewInit(): void {
        // Animate story heading on scroll
        gsap.from("#story h2", {
            scrollTrigger: "#story",
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    }
}
