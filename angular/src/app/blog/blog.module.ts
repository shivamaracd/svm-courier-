import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing.module';

// import { SliderComponent } from './components/slider/slider.component';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { SliderComponent } from './sideber/sideber.component';
import { ServicesComponent } from './services/services.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@NgModule({
    declarations: [
        NavbarComponent,
        HomeComponent,
        SliderComponent,
        ServicesComponent
    ],
    imports: [
        CommonModule,
        BlogRoutingModule,
        RouterModule,
        NgbCarouselModule,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class BlogModule { } 