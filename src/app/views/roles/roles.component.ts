
import { Component, OnInit, ViewChild } from '@angular/core';

@Component({
    selector: 'app-roles',
    templateUrl: './roles.component.html',
    styleUrls: ['./roles.component.scss']
})
export class RolesComponent {
    roles=[
        {name :"Manager", body:"Click the card if you would like to view or edit the manager role functionality.",href: "/main/rolemanagerlist" },
      {name :"Technician" ,body:"Click the card if you would like to view or edit the Technician role functionality.",href: "/main/roletechinicianlist"} ,
      {name :"Roles",body:"Click Here To Edit The Permissions For An Individual User",href:"/viewuser"} ,
     
    ]
    constructor(
    ) {
    }
    navigate(url){
        window.location.href=url;
    }
}
