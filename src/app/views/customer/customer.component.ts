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

@Component({
    selector: 'app-customer',
    templateUrl: './customer.component.html',
    styleUrls: ['./customer.component.scss']
})
export class CustomerComponent {
    @ViewChild('custDlg') custDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;
    @ViewChild('viewDlg') viewDlg: ModalComponent;
    public customerList: Array<any> = [];
    public config : ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    Name:any;
    Email:any;
    ContactName: any;
    PhoneNumber: any;
    Street: any;
    City: any;
    State: any;
    ZipCode: any;

    customer:any;
  
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService
    ) {
        this.refreshInfo();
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
            Contactname:this.ContactName,
            PhoneNumber:this.PhoneNumber,
            Street:this.Street,
            City:this.City,
            State:this.State,
            ZipCode:this.ZipCode,
        }
       

        console.log(params);

        let url;
      
            url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_CUSTOMER;
            
            this.http.post(url, params).subscribe(response => {
                debugger;
                console.log("response",response)
            let result = response.json();
        //   if(result.Success==true)
        if(response.status== 200)
           {
            // this.toast("Success on adding of User!", "success");        
            this.toast("Customer Added Successfully", "success");
            this.onCancelCustomer();
            this.refreshInfo();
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
    refreshInfo() {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            LastId: 0,
            Count: -1,
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.GET_CUSTOMER;
        this.http.post(url, params).subscribe(response => {
            debugger;
            console.log("Customer Data", response.json());
            let result = response.json();
            // if(result.Success == true) {
                if(response.status== 200){
                let list = result.Data;
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.name;
                });
                this.customerList = list;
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

    onDelete(item) {
        this.customer = item;
        console.log(this.customer);
        this.confirmDlg.open();
    }

    onConfirmDelete() {
        this.confirmDlg.close();

        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            CustomerId: this.customer.id,
        };

        console.log(params);

        let url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_CUSTOMER;

        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            console.log(result);
            if(result.Success == true) {
                this.toast("Success on delete customer!", "success");
                this.refreshInfo();
            } else {
                this.toast("Failed on add delete customer!", "danger");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    onCancelDelete() {
        this.confirmDlg.close();        
    }
    // onDetailGroup(item) {
    //     this.storage.setValue('SEL_GROUP', item);
    //     console.log("item",item)
    //      this.router.navigate(['/equipment']);
    // }
    Editinfo(item){
        this.customer = item;
        this.viewDlg.open();

    }
    onConfirmView(){
        // this.router.navigate(['/main/report']);
        this.router.navigate(['/equipment']);
       
    }
    onCancelView(){
        this.viewDlg.close();

    }

}
