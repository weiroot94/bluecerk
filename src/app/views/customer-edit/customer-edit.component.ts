import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET,NavigationExtras } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';

//import{ UserComponent } from './user.'
 
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
 import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { threadId } from 'worker_threads';
 import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
 import { Location } from '@angular/common'
import { Snapshot } from 'aws-sdk/clients/ec2';

@Component({
  selector: 'app-customer-edit',
  templateUrl: './customer-edit.component.html',
  styleUrls: ['./customer-edit.component.scss']
})
export class CustomerEditComponent implements OnInit {
  public firstName = '';
  public phonenumber = '';
  public email="";
  public address = '';
  public contactName = '';
  public Altemail="";
  public Altphone="";
  customer:any
  id='';


  Email:any;
  Name:any;
  Phone:any;
  Address:any;
  ContactName:any
  public customerList: Array<any> = [];
  constructor(         public colors: ColorsService,
    public http: Http,
    private route: ActivatedRoute,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService,
    private location: Location,
    )
   {
    this.customer= 
    this.route.snapshot.paramMap.get('id');
    console.log("customer",this.customer);

    this.Email= this.route.snapshot.paramMap.get('email');
    console.log("email",this.email)
    this.email=this.Email;

    this.Name= this.route.snapshot.paramMap.get('name');
    this.firstName=this.Name;

    this.Phone= this.route.snapshot.paramMap.get('phoneNumber');
    this.phonenumber=this.Phone;


    this.ContactName= this.route.snapshot.paramMap.get('contactName');
    this.contactName=this.ContactName;

    this.Address= this.route.snapshot.paramMap.get('state');
    this.address=this.Address;

   
  }

  ngOnInit() {

  }
  onUpdateProfile(){
    this.Email=this.email;
    this.Name=this.firstName;
    this.Phone=this.Phone;
    this.ContactName=this.contactName;
    this.Address=this.Address;
    this.router.navigate(['/customer']);
  }


}
