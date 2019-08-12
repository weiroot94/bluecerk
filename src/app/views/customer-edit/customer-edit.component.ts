import { Component, OnInit } from '@angular/core';
import { UserService } from '../../shared/users/user.service';
@Component({
  selector: 'app-customer-edit',
  templateUrl: './customer-edit.component.html',
  styleUrls: ['./customer-edit.component.scss']
})
export class CustomerEditComponent implements OnInit {
  public firstName = '';
  public phonenumber = '';
  public email="";
  constructor(  private userInfo: UserService)
   { 
  
    
  }

  ngOnInit() {
  }
  onUpdateProfile(){
    
  }
}
