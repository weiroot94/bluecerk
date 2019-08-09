import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild,ViewEncapsulation } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';

//import{ UserComponent } from './user.'

import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
 import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { threadId } from 'worker_threads';
 import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
 import { Location } from '@angular/common';
 import {IOption} from 'ng-select';
 

@Component({
  selector: 'app-visit-list',
  templateUrl: './visit-list.component.html',
  styleUrls: ['./visit-list.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class VisitListComponent  {

  @ViewChild('custDlg') custDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;
    @ViewChild('viewDlg') viewDlg: ModalComponent;
    public customerList: Array<any> = [];
    public config : ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    public techList: Array<any> = [];
    public techDataList: Array<any> = [];
    public customerDataList: Array<any> = [];
    customer:any;
    public techname :any ='';
    public customername: any ='';
    info: any = {};
    status=1;
    searchOpt: any = {
        tech: '',
        customer: ''
    };
    items = [{'id':1, 'name':'Maintenance'}, 
    {'id':2, 'name': 'Repair'}, 
    {'id':3, 'name': 'Diagnosis'},
    {'id':4, 'name': 'Installation'},
 ];
    selectcustomer:any='';
    selecttechnician:any='';
    selecttype:any='';
    countries:any='';
    VisitorList:any;
    date:any;
    timeuserType:any;
    // bsValue:any='';
    selectedValue:any="";


    // public dateModel = '';
    // public dateMask = [/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/];
  
    // public phoneModel = '';
    // public phoneMask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/];
  
    // public taxModel = '';
    // public taxMask = [/\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/];
  
    // public ssnModel = '';
    // public ssnMask = [/\d/, /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/];
  
    // public eyeScriptModel = '';
    // public eyeScriptMask = ['~', /\d/, '.', /\d/, /\d/, ' ', '~', /\d/, '.', /\d/, /\d/, ' ', /\d/, /\d/, /\d/];
  
    // public ccnModel = '';
    // public ccnMask = [/\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/];
  
  
    // Datepicker
  
    // minDate = new Date(2017, 5, 10);
    // maxDate = new Date(2018, 9, 15);
  
    bsValue:any="";
    
  
    // Timepicker
  
    public hstep: number = 1;
    public mstep: number = 15;
    //public ismeridian: boolean = true;
    public isEnabled: boolean = true;
  
    public mytime: any="";
    public options: any = {
      hstep: [1, 2, 3],
      mstep: [1, 5, 10, 15, 25, 30]
    };
  
    // ng2-select
    // public countries: Array<IOption> = [
    //   {label: 'Belgium', value: 'BE'},
    //   {label: 'Danmark', value: 'DK'},
    //   {label: 'France', value: 'FR', disabled: true},
    //   {label: 'Luxembourg', value: 'LU'},
    //   {label: 'Netherlands', value: 'NL'}
    // ];
  
    // public selectedCountries: Array<string> = ['BE', 'NL'];
  
    // public toggleMode(): void {
    //   this.ismeridian = !this.ismeridian;
    // }
  
    public update(): void {
      const d = new Date();
      d.setHours(14);
      d.setMinutes(0);
      this.mytime = d;
    }
  
    public changed(): void {
      console.log('Time changed to: ' + this.mytime);
    }
  
    public clear(): void {
      this.mytime = void 0;
    }
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private location: Location
    ) {
        this.refreshTech();
       this.refreshCustomer(1) ;
       
    }
    refreshTech() {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            LastId: 0,
            Count: -1,
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.TECH_LIST;
        this.http.post(url, params).subscribe(response => {
            debugger;             
            let result = response.json();
            if(result.Success == true) {
                let list = result.Data;
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.firstName + ' ' + item.lastName;
                    list[index]['phonenumber'] = item.phoneNumber ;
                });
                this.techList = list;
                this.techDataList=list;
                // console.log(this.techList);
                console.log("techManagerList========", this.techList)
            } else {
                this.toast("Failed on loading techs!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }
    refreshCustomer(i) {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            LastId: 0,
            Count: -1,
            Status:i
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.GET_CUSTOMER;
        this.http.post(url, params).subscribe(response => {
            console.log("Customer Data", response);
            let result = response.json();
            // if(result.Success == true) {
                if(response.status== 200){
                let list = result.Data;
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.name;
                });
                this.customerList = list;
                this.customerDataList= list;
            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }
   
    onCancelVisitor(){
        this.custDlg.close();
    }

      genReport(){
          console.log("Generate invoice")

        //   this.router.navigate(['/report']);
           this.router.navigate(['/generate-invoice']);
      }
      goToVisitList(){
       this.custDlg.open();
      }
      public toast(text, type) {
        var toast: Toast = { 
            type: type,
            title: text,
            showCloseButton: true
        };
        
        this.mdToast.pop(toast);
    }
    addTech(event:any){
        this.techDataList = this.filterSearch(0);
    }
    addCustomer(event:any){
        this.customerDataList = this.filterSearch(1);
    }
    filterSearch(j) {
        let list = [];
       
        if(j== 0){
            this.techList.map(item => {

                if(this.searchOpt.tech.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.tech.toLowerCase()) == -1) {
                    return;
                }
                if((item.name.length!= this.techname.trim().length) && item.name.toLowerCase() != this.techname.toLowerCase().trim())
                list.push(item);
            });
    
        }else if(j==1){

            this.customerList.map(item => {

                if(this.searchOpt.customer.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.customer.toLowerCase()) == -1) {
                    return;
                }
    
                if((item.name.length!= this.customername.trim().length) && item.name.toLowerCase() != this.customername.toLowerCase().trim())
                list.push(item);
            });
        }
   

        return list;
    } 
    onChangeValue(type, value) {
        if(value) {
            this.searchOpt[type] = value;
        }

        console.log("SEARCH OPT", this.searchOpt);

        // Do Search function..
        this.techList = this.filterSearch(0);
        this.customerList= this.filterSearch(1);
    }
    
onConfirmVisitor(){
    this.custDlg.close();
    this.selectcustomer= this.customername;
    this.selecttechnician= this.techname;
    this.selecttype=this.countries;
    this.selectedValue=this.bsValue;
    console.log("selectcustomer",this.selectcustomer)
}
showReport(){
    console.log("show report");
    this.router.navigate(['/main/invoice']);
}     
goBack() {
    this.location.back();
  }
}
