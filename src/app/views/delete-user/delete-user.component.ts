import { Component, OnInit } from '@angular/core';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { ApiProvider } from '../../service/api';
import { Http } from '@angular/http';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { Router } from '@angular/router';
@Component({
  selector: 'app-delete-user',
  templateUrl: './delete-user.component.html',
  styleUrls: ['./delete-user.component.scss']
})
export class DeleteUserComponent implements OnInit {
  Employeedata:any;
  employeeId:any;
  public config: ToasterConfig = new ToasterConfig({
    positionClass: 'toast-bottom-right'
});
  constructor( public colors: ColorsService,
    public http: Http,
    private router: Router,
    private userInfo: UserService,
    private mdToast: ToasterService,
    public apiProvider: ApiProvider,) {
      this.getAllEmployee();
     }

  ngOnInit() {
  }

  getAllEmployee() {
    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
    this.apiProvider.getAllEmployee().subscribe(response => {
        console.log("All employee", response['employees'])
        // if (response['status'] == '1') {
        this.Employeedata = response['employees']
        this.employeeId=this.Employeedata._id
      
    })
  }
  onDelete(item){
    console.log("item",item)
    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
    let param={
      employeeId:item._id
    }
    this.apiProvider.deleteEmployee(param).subscribe(response =>{
      console.log("delete employee", response)
      if (response['status'] == '1') {
        this.toast(response['message'], "success");
        this.getAllEmployee();
    }
    else{
        this.toast(response['message'], "failed");
    }
    })
  }
  public toast(text, type) {
    var toast: Toast = {
        type: type,
        title: text,
        showCloseButton: true
    };

    this.mdToast.pop(toast);
}
}
