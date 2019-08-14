import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';

//import{ UserComponent } from './user.'
 import { CustomerRoutingModule } from './customer-routing.module';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
 import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { threadId } from 'worker_threads';
 import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
 import { Location } from '@angular/common';

@Component({
    selector: 'app-customer',
    templateUrl: './customer.component.html',
    styleUrls: ['./customer.component.scss']
})
export class CustomerComponent {
    @ViewChild('custDlg') custDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;
    @ViewChild('viewDlg') viewDlg: ModalComponent;
    @ViewChild('custeditDlg') custeditDlg: ModalComponent;
    
    public customerList: Array<any> = [];
    public config : ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    public email="";
    Name:any;
    Email:any;
    ContactName: any;
    PhoneNumber: any;
    Street: any;
    City: any;
    State: any;
    ZipCode: any;
    status=1;
    searchOpt: any = {
        name: '',
    };
    public custList: Array<any> = [];
    isAdmin=0;
   isActive:boolean;
  buttonName = "Show";
    customer:any;

    editName:any;
    editEmail:any;
    editContactName: any;
    editPhoneNumber: any;
    editStreet: any;
    editCity: any;
    editState: any;
    editZipCode: any;
    teststatus:any;
    check: boolean = true;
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
        this.refreshInfo(1);
        this.isAdmin = this.userInfo.getUserInfo('type');
        console.log("isAdmin",this.isAdmin)
    }

    onCreateCustomer()
    {
         this.custDlg.open();
    }
    onCancelCustomer()
    {
        this.custDlg.close();
    }
    addCustomerToServer() {
  
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            Name: this.Name,
            Email:this.Email,
            ContactName:this.ContactName,
            PhoneNumber:this.PhoneNumber,
            Street:this.Street,
            City:this.City,
            State:this.State,
            ZipCode:this.ZipCode,
           Status:this.status
        }
       

        console.log(params);

        let url;
      
            url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_CUSTOMER;
            
            this.http.post(url, params).subscribe(response => {
                console.log("response",response)
            let result = response.json();
        //   if(result.Success==true)
        if(response.status== 200)
           {
            // this.toast("Success on adding of User!", "success");        
            this.toast("Customer Added Successfully", "success");
            this.onCancelCustomer();
            this.refreshInfo(1);
           }
            // console.log(result);
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }
    onConfirmCustomer()
    {
        this.addCustomerToServer();
        
    }
    refreshInfo(i) {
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
            console.log("Customer Data", response.json());
            let result = response.json();
            // if(result.Success == true) {
                if(response.status== 200){
                let list = result.Data;
                console.log("listt-----",list)
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.name;
                });
                
                this.customerList = list;
                console.log("customerList-----",this.customerList)
                this.custList =list;
                console.log("customerlist--------1",this.custList)
                
            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    onReportGym(item, evt) {
        evt.stopPropagation();
        this.storage.setValue('REPORT_ID', item.id);
        this.storage.setValue('REPORT_FLAG', 'USER');
        this.storage.setValue('REPORT_NAME', item.name);
        this.router.navigate(['/main/report']);
    }

    formatDate(date) {
        let time = new Date(date);
        let year = time.getFullYear();
        let month = time.getMonth() + 1;
        let day = time.getDate();
        let hr: any = time.getHours();
        let min: any = time.getMinutes();
        let pm = 'AM';
        if(hr > 11) {
            pm = 'PM';
            hr = hr == 12 ? hr : hr - 12;
        }
        
        hr = hr > 9 ? '' + hr : '0' + hr;
        min = min > 9 ? '' + min : '0' + min;
        let dateStr = month + "/" + day + "/" + year + " " + hr + ":" + min + " " + pm;
        return dateStr;
    }

    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };
        
        this.mdToast.pop(toast);
    }

    onChangeStatus(status) {
        this.customer = status;
        console.log("teststatus====1", this.customer)
        // console.log(this.customer);
        this.custeditDlg.close();
        this.confirmDlg.open();
       
        
    }

    onConfirmStatus(item) { 
        this.customer=item;        
        console.log()                                 
        // this.confirmDlg.close();
        // console.log("teststatus====2",  teststatus)
        console.log(this.customer.status);
         if(this.customer.status==0){
            debugger;
            this.customer.status=1;
         }
         else{   
            this.customer.status=0;
         }   
         console.log("teststatus====3",this.customer);   
        // if(this.teststatus==0){
        //    debugger;
        //    this.teststatus=1;
        // }
        // else{   
        //    this.teststatus=0;
        // }   
        // console.log("teststatus====3",this.teststatus); 
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            CustomerId: this.customer.id,
            Status:this.customer.status,
            // Status:this.customer,
          
        };

        console.log("params",params);    

        let url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_CUSTOMER;
        this.http.post(url, params).subscribe(response => {
            console.log(response.json());
            let result = response.json();
            console.log(result);
            if(result.Success == true) {
                this.toast("Cutomer Updated Sucessfully!", "success");
                console.log("status2",this.customer.status)
            this.refreshInfo(this.customer.status);
            // this.refreshInfo(this.customer);
           
            } else {
                this.toast("Failed to Update Cutomer !", "danger");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    onCancelStatus() {
        this.confirmDlg.close();        
    }
    // onDetailGroup(item) {
    //     this.storage.setValue('SEL_GROUP', item);
    //     console.log("item",item)
    //      this.router.navigate(['/equipment']);
    // }
    Editinfo(item){
        this.customer = item;
        this.router.navigate(['/equipment']);

    }
    // onConfirmView(){
    //      this.viewDlg.close();
    //     // this.router.navigate(['/main/report']);
    //     this.router.navigate(['/equipment']);
       
    // }
    // onCancelView(){
    //     this.viewDlg.close();
    // }
    goBack() {
        this.location.back();
      }

      genReport(){
          console.log("Generate invoice")
        //   this.router.navigate(['/report']);
           this.router.navigate(['/generate-invoice']);
      }
      genScan(){
          this.router.navigate(['/main/scan']);
      }
      goToVisitList(){
          console.log("In visit list")
        this.router.navigate(['/visitlist']);
      }
      goToEditCustomer(){
       // this.router.navigate(['/main/report']);
       this.router.navigate(['/equipment']);
      
   }
   filterSearch() {
       let list = [];
       this.customerList.map(item => {

           if(this.searchOpt.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
               return;
           }

           list.push(item);
       });

       return list;
   }
   onChangeSearchValue(name, value) {
    if(value) {
        this.searchOpt[name] = value;
    }

    console.log("SEARCH OPT", this.searchOpt);

    // Do Search function..
    this.custList = this.filterSearch();
    console.log("customerlist------2",this.custList)
}

    onEditCustomer(item){
        this.custeditDlg.open();
        this.editName=item.name;
        console.log("edit name",this.editName)
        this.editEmail=item.email;
        this.editPhoneNumber=item.phoneNumber;
        this.editContactName=item.contactName;
        this.editState=item.state;
        this.editCity=item.city;
        this.editStreet=item.street;
        this.ZipCode=item.ZipCode;
        this.teststatus=item.status;
        console.log("teststatus",  this.teststatus)
        
        // this.customer = item;
        // let email=item.email;
        // let id =item.id;
        // let name=item.name;
        // let phoneNumber=item.phoneNumber;
      
       //  this.router.navigate(['main/customeredit',{'id':id,'email':email,'name':name,'phoneNumber':phoneNumber,'contactName':this.customer.contactName,'state':this.customer.state}]);
        // this.router.navigate(['main/customeredit']);
        
    }

    onCancelEditCustomer(){
        this.custeditDlg.close();
    }
    onConfirmEditCustomer(){
        
    }
    activestatus(){
        // this.teststatus =! this.status;
        // this.customer=item.status;
        console.log("teststatus------",  this.teststatus)
        if(this.teststatus==1)
        {
           this.teststatus==0
            this.isActive=true;
            console.log("status --------",this.teststatus)
            console.log("isActve",this.isActive)
        }
        else if(this.teststatus==0){
            this.teststatus==1
            this.isActive=false;
            console.log("status==0-------",this.status)
            console.log("isActve",this.isActive)
    
        }
            
         
        
    }
    // toggle(status) {
    //     status = !status;
    
    //     // CHANGE THE NAME OF THE BUTTON.
    //     if( status==0)  
    //       this.buttonName = "Hide";
    //     else
    //       this.buttonName = "Show";
    //   }
}
