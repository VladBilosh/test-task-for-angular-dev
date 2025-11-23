import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';

import { MainpageComponent } from './mainpage.component';
import { MainpageRoutingModule } from './mainpage-routing.module';
import { SharedModule } from '@shared';
import { UsernamePipe } from './username.pipe';

@NgModule({
  declarations: [MainpageComponent, UsernamePipe],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    TranslateModule,
    MainpageRoutingModule,
    SharedModule,
  ],
})
export class MainpageModule {}

