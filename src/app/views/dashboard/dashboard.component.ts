import { Component, ViewEncapsulation ,ViewChild} from '@angular/core';
import { DragulaService } from 'ng2-dragula';
import { UserService } from '../../shared/users/user.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import dragula from 'dragula';
import { routes } from '../../app.routing';
import { ApiProvider } from '../../service/api';

@Component({
  templateUrl: 'dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent {
  isadmin: any;
  dashboard = [];

  items = [
    { name: "Group", link: "Group Link", href: "/group", i: "fa fa-users" },
    { name: "Technicians", link: "Technician List Link", href: "/tech", i: " fa fa-user" },
    { name: "Managers", link: "Manager List Link", href: "/manager", i: "fa fa-user" },
    { name: "Equipment Type", link: "Equipment Type", href: "/type", i: "fa fa-wrench" },
    { name: "Brands", link: "Brands", href: "/brand", i: "fa fa-pencil" },
    { name: "Customer Equipment List", link: "Customer Equipment Link", href: "/equipment", i: "fa fa-list" },
    { name: "Customer List", link: "Customer List Link", href: "/customer", i: "fa fa-list" },
    { name: "Schedule", link: "visitlist Link", href: "/visitlist", i: "fa fa-calendar" },
    { name: "Purchased Tags", link: "Purchased Tags link", href: "/purchasedtag", i: "fa fa-tags" },
    { name: "Buy Blue Tag", link: "Bug Blue Tag Link", href: "/buytag", i: "fa fa-tag" },
    { name: "Company Inventory", link: "Company Inventory", href: "/inventory", i: "fa fa-wrench" },
    { name: "Admin", link: "Admin", href: "/admin", i: "fa fa-user" },

  ]

  adminitems = [
    { name: "Group", link: "Group Link", href: "/group", i: "fa fa-users" },
    { name: "Technicians", link: "Technician List Link", href: "/tech", i: " fa fa-user" },
    { name: "Schedule", link: "visitlist Link", href: "/visitlist", i: "fa fa-calendar" },
    { name: "Invoices", link: "invoice Link", href: "/pastinvoice", i: "fa fa-calendar" },
  ]

  hovered: boolean;
  userdata: any;
  role: any;
  customerdata:any;
  technicianData:any;
  imageUrl:any;
  constructor(private dragulaService: DragulaService, private user: UserService,public router:Router,public apiProvider:ApiProvider) {
    // this.isadmin = this.user.getUserInfo('type')
    // if (this.user.getUserInfo('email') == 'officeadmin@gmail.com') {
    //   this.dashboard = this.adminitems;

    // } else {
    //   this.dashboard = this.items;
    // }

    // this.dragulaService.drop.subscribe(value => {

    // });
    this.getCustomer('true', 'false');
    this.getTechnician();
  
    this.userdata = JSON.parse(user.getUserData('userInfo'));
    this.role = this.userdata['permissions']['role'];
    console.log("role",this.role)
    if (this.role == 3){
      this.dashboard = this.items;
      console.log("dashboard items",this.dashboard)
    }else if (this.role == 0 || this.role == 1 || this.role == 2){
      this.dashboard = this.adminitems;
    }

  }
  getCustomer(includeActive, includeNonActive) {
    this.apiProvider.apitoken = JSON.parse(this.user.getUserData('token'));
    let params = {
        includeActive: includeActive,
        includeNonActive: includeNonActive,
    }
    this.apiProvider.getCustomer(params).subscribe(response => {
        if (response['status'] == '1') {
            this.customerdata = response['customers'];
            // this.custList = this.customerdata
            console.log(this.customerdata); 
        } 
    })
}
getTechnician() {
  this.apiProvider.apitoken = JSON.parse(this.user.getUserData('token'));
  this.apiProvider.getTechnician().subscribe(response => {
      console.log("tech response",response)
      if (response['status'] == '1') {
          this.technicianData = response['users'];
        console.log(this.technicianData)
      }
  })
}


}
