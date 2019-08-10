import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';

import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material';

import * as AWS from 'aws-sdk/global';
import * as S3 from 'aws-sdk/clients/s3';
import { Location } from '@angular/common';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss']
})
export class BillingComponent implements OnInit {

  valForm2: FormGroup;
    
  toasterService: ToasterService;
  history=[
    {name :"Billing Methods",href: "/main/billing" ,i:"fa fa-money"},
    {name :"History",href: "/main/billinghistory", i:"cui-task"} ,
 
]

  constructor(private location: Location,) { }

  ngOnInit() {
  }
  navigate(url){
    window.location.href=url;
   }
   goBack() {
    this.location.back();
  }
//     constructor(
//         public http: Http,
//         private route: ActivatedRoute,
//         private router: Router,
//         private mdToast: ToasterService,
//         private location: Location,
//         fb: FormBuilder,
//         public dialog: MatDialog,
//         toasterService: ToasterService,
//     ) {
//         this.toasterService = toasterService;
//         this.valForm2 = fb.group({
//             'Unit': [null, Validators.required],
//             'Work_Performed': [null, Validators.required],
//             'note': [null, Validators.required],
//             'techname': [null, Validators.required],
//             'time': [null, Validators.required],
//         });
//     }
//   ngOnInit() {
//   }
//   showReport(){
//     this.router.navigate(['/main/invoice']);
// }

}
