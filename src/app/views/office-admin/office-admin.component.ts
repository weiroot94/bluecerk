import { Component, OnInit, ViewChild } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';

import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { CustomValidators } from 'ng2-validation';
import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
@Component({
  selector: 'app-office-admin',
  templateUrl: './office-admin.component.html',
  styleUrls: ['./office-admin.component.scss']
})
export class OfficeAdminComponent implements OnInit {
  @ViewChild('addDlg') addDlg: ModalComponent;
  
  public config : ToasterConfig = new ToasterConfig({
    positionClass: 'toast-bottom-right'
});
  officeadminname:any;
  public officeadminList: Array<any> = [];
  public officeadmin: any = {
    FirstName: '',
    LastName: '',
    Email: '',
  };
  officeadminInfo: any = {};
  list:any=[];

    // new api
    email:'';
    password:'';
    firstName:'';
    lastName:'';
    phone:'';
    officeadminData:'';
    userdata:any;
    role:any;
  constructor(public colors: ColorsService,
    public http: Http,
    private route: ActivatedRoute,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService,
    fb: FormBuilder,private location: Location,
    public apiProvider :ApiProvider
     ) { 
      this.refreshInfo();
      this.getOfficeAdmin();
      console.log("admin list111",this.storage.getValue('grouplist'))
      this.officeadminForm = fb.group({
        'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
        'firstName': [null, Validators.required],
        'lastName': [null, Validators.required],
        'password': [null, Validators.required],
        'phone': [null,  Validators.required],
    });
    this.userdata=JSON.parse(this.userInfo.getUserData('userInfo'));
    console.log("userInfo==",this.userdata)
    this.role=this.userdata['permissions']['role'];
    console.log("role",this.role)
    this.isAdmin = this.userInfo.getUserInfo('type');
        console.log("isAdmin",this.isAdmin)
  }
  isAdmin=0;
  adminLastName:any;
  adminFirstName:any;
  adminemail:any;
  officeadminForm: FormGroup;
  
  ngOnInit() {
  }

//new api
getOfficeAdmin(){
  this.apiProvider.apitoken= JSON.parse(this.userInfo.getUserData('token'));
  this.apiProvider.getOfficeAdmin().subscribe(response =>{
    console.log("get admin",response);
    if(response['status']=='1'){
      this.officeadminData=response['users']
  }else if(response['status']=='0'){
    this.toast("You are not authorized for this action. Please contact admin for more details!", "failed");
}

  })
}

  onCreateOfficeAdmin(){

    this.officeadminInfo.FirstName="";
    this.officeadminInfo.LastName="";
    this.officeadminInfo.Email="";
    this.addDlg.open();

  }
  onCancelOfficeAdmin(){
this.addDlg.close();
  }
  onConfirmOfficeAdmin(){
   //new api
   this.apiProvider.apitoken= JSON.parse(this.userInfo.getUserData('token'));
   let param={
      email:this.email,
      password:this.password,
      firstName:this.firstName,
      lastName:this.lastName,
      phone:this.phone
   }

   this.apiProvider.createOfficeAdmin(param).subscribe(response =>{
     debugger;
     console.log("admin response",response);
     debugger;
     if(response['status']== '1'){
         debugger
       this.toast("User created successfully!", "success");
       this.getOfficeAdmin();
     }else
     if(this.role == '3'){
       debugger;
      if(response['status']=='0'){
        this.toast( "Email address already registered. Please try with some other email address", "failed");
      }else
        if(response['status']=='0'){
          this.toast("You are not authorized for this action. Please contact admin for more details!", "failed");
      }
     
     }
   
   })



    this.addDlg.close();
    
    // this.list = { adminFirstName:this.officeadminInfo.FirstName, adminLastName:this.officeadminInfo.LastName,adminEmail:this.officeadminInfo.Email}
    // this.officeadminList.push(this.list);
    // console.log("officeadmin List",this.officeadminList);
    // this.storage.setValue("officeadminlist",this.officeadminList)

  }
refreshInfo(){
  if(this.storage.getValue('officeadminlist') !=  undefined)
  this.officeadminList= this.storage.getValue('officeadminlist')
  console.log("storage list",this.officeadminList);
  
  
}

  checkValidation()
  {
      for (let controller in this.officeadminForm.controls) {
          this.officeadminForm.get(controller).markAsTouched();
        }
        if(this.officeadminForm.invalid) {
            return false;
        }
       else
      {
          //this.onSignUpNow();
          this.onConfirmOfficeAdmin();
      }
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
