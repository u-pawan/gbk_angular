import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';

const routes: Routes = [
    { path: '', redirectTo: '/', pathMatch: 'full' }
];

bootstrapApplication(AppComponent, {
    providers: [
        provideRouter(routes,
            withInMemoryScrolling({
                scrollPositionRestoration: 'enabled',
                anchorScrolling: 'enabled'
            })
        ),
        provideHttpClient()
    ]
}).catch(err => console.error(err));
