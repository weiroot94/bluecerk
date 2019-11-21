import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'People'
    },
    children: [
       {
        
            path: 'group',
            loadChildren: './group/group.module#GroupModule'
        },
        {
            path: 'tech',
            loadChildren: './tech/tech.module#TechModule'
        },
        {
            path: 'manager',
            loadChildren: './manager/manager.module#ManagerModule'
        },
        {
            path: 'officeadmin',
            loadChildren: './office-admin/office-admin.module#OfficeAdminModule'
        },
  
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PeopleRoutingModule {}
