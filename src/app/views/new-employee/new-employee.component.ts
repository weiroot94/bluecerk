import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-new-employee',
  templateUrl: './new-employee.component.html',
  styleUrls: ['./new-employee.component.scss']
})
export class NewEmployeeComponent implements OnInit {
  profile:any;
  employeeData:any;
  auth:any;
  name:any;
  email:any;
  constructor(private route:ActivatedRoute) { 

    // console.log(this.route.snapshot.queryParams["employeeData"]);
    // this.employeeData = JSON.parse(this.route.snapshot.queryParams["employeeData"]);
    // console.log(this.employeeData)
    
    // this.name = this.employeeData['profile']['displayName'];
    // console.log(this.name)
    // this.email = this.employeeData['auth']['email'];
  }

  ngOnInit() {
  }


}
