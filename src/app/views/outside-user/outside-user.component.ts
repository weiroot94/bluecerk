import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-outside-user',
  templateUrl: './outside-user.component.html',
  styleUrls: ['./outside-user.component.scss']
})
export class OutsideUserComponent implements OnInit {
userEmail=[
  {email:'abc@getMaxListeners.com'},
  {email:'test@getMaxListeners.com'},
  {email:'abc111@getMaxListeners.com'}
]

permissions=[
  {permission:'1'},
  {permission:'2'},
  {permission:'3'}
]
  constructor(public route:Router) { }

  ngOnInit() {
  }


  addUser($event){

  }

  selectUser(){

  }
  addPermissions($event){

  }

  selectPermissions(){

  }
  goToUser(){
    this.route.navigate(['/main/authorisedUser']);
  }
  goToInvite(){
    this.route.navigate(['/main/inventUser']);
  }
}
