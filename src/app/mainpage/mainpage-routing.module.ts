import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MainpageComponent } from './mainpage.component';
import { HasAccessTokenGuard } from './has-access-token.guard';

const routes: Routes = [
  {
    path: '',
    component: MainpageComponent,
    canActivate: [HasAccessTokenGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainpageRoutingModule {}

