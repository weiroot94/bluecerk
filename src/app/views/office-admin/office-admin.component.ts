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
@Component({
  selector: 'app-office-admin',
  templateUrl: './office-admin.component.html',
  styleUrls: ['./office-admin.component.scss']
})
export class OfficeAdminComponent implements OnInit {
  @ViewChild('addDlg') addDlg: ModalComponent;
  officeadminname:any;
  public officeadminList: Array<any> = [];
  public officeadmin: any = {
    FirstName: '',
    LastName: '',
    Email: '',
  };
  officeadminInfo: any = {};
  list:any=[];
  constructor(public colors: ColorsService,
    public http: Http,
    private route: ActivatedRoute,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService,
    fb: FormBuilder,private location: Location
     ) { 
      this.refreshInfo();
      console.log("admin list111",this.storage.getValue('grouplist'))
      this.officeadminForm = fb.group({
        'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
        'firstName': [null, Validators.required],
        'lastName': [null, Validators.required],
        'phoneNumber': [null],
    });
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
    this.addDlg.close();
    
    this.list = { adminFirstName:this.officeadminInfo.FirstName, adminLastName:this.officeadminInfo.LastName,adminEmail:this.officeadminInfo.Email}
    this.officeadminList.push(this.list);
    console.log("officeadmin List",this.officeadminList);
    this.storage.setValue("officeadminlist",this.officeadminList)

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
  
}
