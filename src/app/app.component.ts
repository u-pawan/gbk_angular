import { Component } from '@angular/core';
import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { StoryComponent } from './story/story.component';
import { ProductsComponent } from './products/products.component';
import { CustomComponent } from './custom/custom.component';
import { FooterComponent } from './footer/footer.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        NavbarComponent,
        HeroComponent,
        StoryComponent,
        ProductsComponent,
        CustomComponent,
        FooterComponent
    ],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
    title = 'gbk-apparels';
}
