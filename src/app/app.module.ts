import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BlueComponent } from './blue/blue.component';
import { BlackComponent } from './black/black.component';
import { YellowComponent } from './yellow/yellow.component';
import { GreenComponent } from './green/green.component';
import { MyListComponent } from './my-list/my-list.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    BlueComponent,
    BlackComponent,
    YellowComponent,
    GreenComponent,
    MyListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
