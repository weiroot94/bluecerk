import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Import Containers
import { DefaultLayoutComponent } from './containers';

import { LoginComponent } from './views/login/login.component';
import { AccessComponent } from './views/access/access.component';
import { RecoverComponent } from './views/recover/recover.component';

export const routes: Routes = [
  
  {    
    path: '',    
    redirectTo: 'login/',    
    pathMatch: 'full',    
  },  
  {
    path: 'login',
    component: LoginComponent,
    data: {
      title: 'Login Page'
    }
  },  
  {
    path: 'login/:from',
    component: LoginComponent,
    data: {
      title: 'Login Page'
    }
  },
  { path: 'access', pathMatch: 'full', component: AccessComponent} ,
  { path: 'recover', pathMatch: 'full', component: RecoverComponent} ,
  {
    path: '',
    component: DefaultLayoutComponent,
    data: {
      title: 'Home'
    },
    children: [
      {
        path: 'dashboard',
        loadChildren: './views/dashboard/dashboard.module#DashboardModule'
      },
      {
        path: 'main',
        loadChildren: './views/home/home.module#HomeModule'
      },
      {
        path: 'location',
        loadChildren: './views/gym_owner/gym.module#GymModule'
      },
      {
        path: 'manufacture',
        loadChildren: './views/manufacture/manufacture.module#ManufactureModule'
      },
      {
        path: 'user',
        loadChildren: './views/user/user.module#UserJSModule'
      },
      {
        path: 'home',
        loadChildren: './views/home/home.module#HomeModule'    
      },
      {
        path: 'tech_manager',
        loadChildren: './views/tech-manager/tech-manager.module#TechManagerModule'
      },


      {
        path: 'people',
        loadChildren: './views/people/people.module#PeopleModule'
      },
      {
        path: 'group',
        loadChildren: './views/people/group/group.module#GroupModule'
      },
      {
        path: 'tech',
        loadChildren: './views/people/tech/tech.module#TechModule'
      },
      {
        path: 'manager',
        loadChildren: './views/people/manager/manager.module#ManagerModule'
      },
      {
        path: 'officeadmin',
        loadChildren: './views/people/office-admin/office-admin.module#OfficeAdminModule'
      },


      {
        path: 'equipments',
        loadChildren: './views/equipments/equipments.module#EquipmentsModule'
      },    
      {
        path: 'equipment',
        loadChildren: './views/equipments/equipment/equipment.module#EquipmentModule'
      },
      {
        path: 'brand',
        loadChildren: './views/equipments/brand/brand.module#BrandModule' 
      },



      {
        path: 'customers',
        loadChildren: './views/customers/customers.module#CustomersModule'
      },
      {
        path: 'customerlist',
        loadChildren: './views/customers/customer-list/customer-list.module#CustomerListModule'
      },
      {
        path: 'schedule',
        loadChildren: './views/customers/visit-list/visit-list.module#VisitListModule'
      },
      {
        path: 'customers/:id',
        loadChildren: './views/customers/visit-list/visit-list.module#VisitListModule'
      },
      {
        path: 'customer',
        loadChildren: './views/customers/customer/customer.module#CustomerModule'
      },
      {
        path: "newcustomer",
        loadChildren:
          "./views/customers/new-customer/new-customer.module#NewCustomerModule"
      },



      {
        path: 'tags',
        loadChildren: './views/tags/tags.module#TagsModule'
      },
      {
        path: 'buytag',
        loadChildren: './views/tags/buytag/buytag.module#BuytagModule'
      },
      {
        path: 'purchasedtag',
        loadChildren: './views/tags/purchased-tag/purchased-tag.module#PurchasedTagModule'
      },


      {
        path: 'inventorys',
        loadChildren: './views/inventorys/inventorys.module#InventorysModule'
      },
      {
        path: 'inventory',
        loadChildren: './views/inventorys/inventory/inventory.module#InventoryModule'
      },




      {
        path: 'pastinvoice',
        loadChildren: './views/past-invoice/past-invoice.module#PastInvoiceModule'
      },
     
     
      
      {
        path: 'generate-invoice',
        loadChildren: './views/generate-invoice/generate-invoice.module#GenerateInvoiceModule'
      },

     
      
      {
        path: 'type',
        loadChildren: './views/type/type.module#TypeModule'
      },
     
      {
        path: 'assignbrand',
        loadChildren: './views/assignbrand/assignbrand.module#AssignBrandModule' 
      },
      {
        path: 'profile',
        loadChildren: './views/profile/profile.module#ProfileModule'
      },
    
     


      {
        path: 'admins',
        loadChildren: './views/admins/admins.module#AdminsModule'   
      },

      {
        path: 'admin',
        loadChildren: './views/admins/admin/admin.module#AdminModule'   
      },
      {
        path: 'newuser',
        loadChildren: './views/admins/new-user/new-user.module#NewUserModule'
      },
   



      {
        path: 'roles',
        loadChildren: './views/roles/roles.module#RolesModule'   
      },
      {
        path: 'company-profile',
        loadChildren: './views/company-profile/company-profile.module#CompanyProfileModule'   
      },
      {
        path: 'setting',
        loadChildren: './views/setting/setting.module#SettingModule'   
      },
      {
        path: 'viewuser',
        loadChildren: './views/viewuser/viewuser.module#ViewuserModule'   
      },
     
      {
        path: "newemployee",
        loadChildren:
          "./views/new-employee/new-employee.module#NewEmployeeModule"
      },
      {
        path: 'companyEquipmentList',
        loadChildren: './views/company-equipment/company-equipment.module#CompanyEquipmentModule'
      },
      {
        path: 'chat',
        loadChildren: './views/chat/chat.module#ChatModule'
      },

      {
        path: "viewnewuser",
        loadChildren:
          "./views/view-new-user/view-new-user.module#ViewNewUserModule"
      },
      // {
      //   path: "viewuserinfo",
      //   loadChildren:
      //     "./views/view-user-info/view-user-info.module#ViewUserInfoModule"
      // },
      {
        path: "viewuserinfo/:id",
        loadChildren:
          "./views/view-user-info/view-user-info.module#ViewUserInfoModule"
      },
      
      
    ]       
  }
];

@NgModule({
  imports: [ RouterModule.forRoot(routes) ],
  exports: [ RouterModule ]
})
export class AppRoutingModule {}
