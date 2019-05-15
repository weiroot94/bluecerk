import { NgModule } from '@angular/core';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { ChartsModule } from 'ng2-charts';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { ButtonsModule } from 'ngx-bootstrap/buttons';

import { TechManagerComponent } from './tech-manager.component';
import { TechManagerRoutingModule } from './tech-manager-routing.module';

@NgModule({
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TechManagerRoutingModule,
    ChartsModule,
    BsDropdownModule,
    ButtonsModule.forRoot()
  ],
  declarations: [ TechManagerComponent ]
})
export class TechManagerModule { }
