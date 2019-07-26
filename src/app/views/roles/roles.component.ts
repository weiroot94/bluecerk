
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
    selector: 'app-roles',
    templateUrl: './roles.component.html',
    styleUrls: ['./roles.component.scss']
})
export class RolesComponent {
    roles=[
        {name :"Manager", body:"Click the card if you would like to view or edit the manager role functionality.",href: "/main/roletechinicianlist" },
      {name :"Technician" ,body:"Click the card if you would like to view or edit the Technician role functionality.",href: "/company-profile"} ,
      {name :"Roles",body:"Click Here To Edit The Permissions For An Individual User",href:"/viewuser"} ,
     
    ]
    constructor(
        private router: Router,
        private location: Location
    ) {
    }
    navigate(){
        this.router.navigate(['/main/roletechinicianlist']);
    }
    goBack() {
        this.location.back();
      }
}
