import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { CustomerRoutingModule } from './customer-routing.module';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
import { throwIfAlreadyLoaded } from '../../core/module-import-guard';
import { consoleTestResultHandler } from 'tslint/lib/test';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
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
    public config: ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    editName: any;
    editEmail: any;
    editContactName: any;
    editPhoneNumber: any;
    editStreet: any;
    editCity: any;
    editState: any;
    editZipCode: any;
    teststatus: any;
    check: boolean = true;
    status = 1;
    // new api
    name: any;
    email: any;
    contactName: any;
    phone: any;
    street: any;
    city: any;
    state: any;
    zipCode: any;
    customer: any;
    // includeActive = true;
    // includeNonActive=true;
    customerdata: any;
    userdata: any;
    role: any;
    searchOpt: any = {
        name: '',
    };
    public custList: Array<any> = [];
    customerFrom: FormGroup;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private location: Location,
        public apiProvider: ApiProvider,
        fb: FormBuilder
    ) {
        this.getCustomer(true, false);
        this.userdata = JSON.parse(this.userInfo.getUserData('userInfo'));
        this.role = this.userdata['permissions']['role'];
        this.customerFrom = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'name': [null, Validators.required],
        });
    }
    //new api
    getCustomer(includeActive, includeNonActive) {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let params = {
            includeActive: includeActive,
            includeNonActive: includeNonActive,
        }
        this.apiProvider.getCustomer(params).subscribe(response => {
            if (response['status'] == '1') {
                this.customerdata = response['customers'];
                this.custList = this.customerdata
            } else if (response['status'] == '0') {
                this.toast("All fields required!", "failed");
            }
        })
    }

    onCreateCustomer() {
        this.custDlg.open();
    }
    onCancelCustomer() {
        this.custDlg.close();
    }
    addCustomerToServer() {
        //new api
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let params = {
            email: this.email,
            name: this.name,
            contactName: this.contactName,
            phone: this.phone,
            city: this.city,
            state: this.state,
            street: this.street,
            zipCode: this.zipCode,
        }
        this.apiProvider.createCustomer(params).subscribe(response => {
            if (response['status'] == '1') {
                this.toast("Customer created successfully", "success");
                this.getCustomer(true, false);
            }
        })
    }
    onConfirmCustomer() {
        this.addCustomerToServer();
        this.custDlg.close();
    }
    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };
        this.mdToast.pop(toast);
    }
    onCancelEditCustomer() {
        this.custeditDlg.close();
    }
    onConfirmEditCustomer() {
    }
    filterSearch() {
        let list = [];
        this.customerdata.map(item => {
            if (this.searchOpt.name.length > 0 && item.info.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
                return;
            }
            list.push(item);
        });
        return list;
    }
    onChangeSearchValue(name, value) {
        if (value) {
            this.searchOpt[name] = value;
        }

        // Do Search function..
        this.custList = this.filterSearch();
    }
    onChangeStatus(status) {
        this.customer = status;
        this.custeditDlg.close();
        this.confirmDlg.open();
    }
    Editinfo(item) {
        this.customer = item;
        this.router.navigate(['/equipment']);
    }
}

















// ===================================OLD CODE============================================

// import { validate } from 'codelyzer/walkerFactory/walkerFn';
// import { Component, OnInit, ViewChild } from '@angular/core';
// import { Http } from '@angular/http';
// import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
// import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
// import { CustomerRoutingModule } from './customer-routing.module';
// import { ColorsService } from '../../shared/colors/colors.service';
// import { UserService } from '../../shared/users/user.service';
// import { EnvVariables } from '../../service/env-variables';
// import { Router } from '@angular/router';
// import { StorageService } from '../../shared/storage/storage.service';
// import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
// import { Location } from '@angular/common';
// import { ApiProvider } from '../../service/api';
// import { throwIfAlreadyLoaded } from '../../core/module-import-guard';
// import { consoleTestResultHandler } from 'tslint/lib/test';

// @Component({
//     selector: 'app-customer',
//     templateUrl: './customer.component.html',
//     styleUrls: ['./customer.component.scss']
// })
// export class CustomerComponent {
//     @ViewChild('custDlg') custDlg: ModalComponent;
//     @ViewChild('confirmDlg') confirmDlg: ModalComponent;
//     @ViewChild('viewDlg') viewDlg: ModalComponent;
//     @ViewChild('custeditDlg') custeditDlg: ModalComponent;

//     public customerList: Array<any> = [];
//     public config: ToasterConfig = new ToasterConfig({
//         positionClass: 'toast-bottom-right'
//     });
//     // public email="";
//     Name: any;
//     Email: any;
//     ContactName: any;
//     PhoneNumber: any;
//     Street: any;
//     City: any;
//     State: any;
//     ZipCode: any;
//     status = 1;
//     searchOpt: any = {
//         name: '',
//     };
//     public custList: Array<any> = [];
//     isAdmin = 0;
//     customer: any;

//     editName: any;
//     editEmail: any;
//     editContactName: any;
//     editPhoneNumber: any;
//     editStreet: any;
//     editCity: any;
//     editState: any;
//     editZipCode: any;
//     teststatus: any;
//     check: boolean = true;
//     constructor(
//         public colors: ColorsService,
//         public http: Http,
//         private route: ActivatedRoute,
//         private router: Router,
//         private userInfo: UserService,
//         private storage: StorageService,
//         private mdToast: ToasterService,
//         private location: Location,
//         public apiProvider: ApiProvider
//     ) {
//         this.refreshInfo(1);
//         this.isAdmin = this.userInfo.getUserInfo('type');
//     }
//     onCreateCustomer() {
//         this.custDlg.open();
//     }
//     onCancelCustomer() {
//         this.custDlg.close();
//     }
//     addCustomerToServer() {
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Name: this.Name,
//             Email:this.Email,
//             ContactName:this.ContactName,
//             PhoneNumber:this.PhoneNumber,
//             Street:this.Street,
//             City:this.City,
//             State:this.State,
//             ZipCode:this.ZipCode,
//            Status:this.status
//         }
//         let url;
//             url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_CUSTOMER;
//             this.http.post(url, params).subscribe(response => {
//             let result = response.json();
//         //   if(result.Success==true)
//         if(response.status== 200)
//            {        
//             this.toast("Customer Added Successfully", "success");
//             this.onCancelCustomer();
//             this.refreshInfo(1);
//            }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }
//     onConfirmCustomer() {
//         this.addCustomerToServer();
//         this.custDlg.close();

//     }
//     refreshInfo(i) {
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             LastId: 0,
//             Count: -1,
//             Status: i
//         };

//         let url;
//         url = EnvVariables.SERVER_ADDR + EnvVariables.GET_CUSTOMER;
//         this.http.post(url, params).subscribe(response => {
//             let result = response.json();
//             // if(result.Success == true) {
//             if (response.status == 200) {
//                 let list = result.Data;
//                 list.map((item, index) => {
//                     list[index]['No'] = index + 1;
//                     list[index]['name'] = item.name;
//                 });

//                 this.customerList = list;
//                 this.custList = list;

//             } else {
//                 this.toast("Failed on loading users!", "failed");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }

//     onReportGym(item, evt) {
//         evt.stopPropagation();
//         this.storage.setValue('REPORT_ID', item.id);
//         this.storage.setValue('REPORT_FLAG', 'USER');
//         this.storage.setValue('REPORT_NAME', item.name);
//         this.router.navigate(['/main/report']);
//     }

//     formatDate(date) {
//         let time = new Date(date);
//         let year = time.getFullYear();
//         let month = time.getMonth() + 1;
//         let day = time.getDate();
//         let hr: any = time.getHours();
//         let min: any = time.getMinutes();
//         let pm = 'AM';
//         if (hr > 11) {
//             pm = 'PM';
//             hr = hr == 12 ? hr : hr - 12;
//         }

//         hr = hr > 9 ? '' + hr : '0' + hr;
//         min = min > 9 ? '' + min : '0' + min;
//         let dateStr = month + "/" + day + "/" + year + " " + hr + ":" + min + " " + pm;
//         return dateStr;
//     }

//     public toast(text, type) {
//         var toast: Toast = {
//             type: type,
//             title: text,
//             showCloseButton: true
//         };

//         this.mdToast.pop(toast);
//     }

//     onChangeStatus(status) {
//         this.customer = status;
//         this.custeditDlg.close();
//         this.confirmDlg.open();
//     }

//     onConfirmStatus(item) {
//         this.customer = item;
//         if (this.customer.status == 0) {
//             this.customer.status = 1;
//         }
//         else {
//             this.customer.status = 0;
//         }
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             CustomerId: this.customer.id,
//             Status: this.customer.status,
//         };

//         let url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_CUSTOMER;
//         this.http.post(url, params).subscribe(response => {
//             let result = response.json();
//             if (result.Success == true) {
//                 this.toast("Cutomer Updated Sucessfully!", "success");
//                 this.refreshInfo(this.customer.status);
//                 // this.refreshInfo(this.customer);

//             } else {
//                 this.toast("Failed to Update Cutomer !", "danger");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }

//     onCancelStatus() {
//         this.confirmDlg.close();
//     }
//     // onDetailGroup(item) {
//     //     this.storage.setValue('SEL_GROUP', item);
//     //      this.router.navigate(['/equipment']);
//     // }
//     Editinfo(item) {
//         this.customer = item;
//         this.router.navigate(['/equipment']);

//     }
//     // onConfirmView(){
//     //      this.viewDlg.close();
//     //     // this.router.navigate(['/main/report']);
//     //     this.router.navigate(['/equipment']);

//     // }
//     // onCancelView(){
//     //     this.viewDlg.close();
//     // }
//     goBack() {
//         this.location.back();
//     }

//     genReport() {
//         //   this.router.navigate(['/report']);
//         this.router.navigate(['/generate-invoice']);
//     }
//     genScan() {
//         this.router.navigate(['/main/scan']);
//     }
//     goToVisitList() {
//         this.router.navigate(['/visitlist']);
//     }
//     goToEditCustomer() {
//         // this.router.navigate(['/main/report']);
//         this.router.navigate(['/equipment']);

//     }
//     filterSearch() {
//         let list = [];
//         this.customerList.map(item => {

//             if (this.searchOpt.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
//                 return;
//             }

//             list.push(item);
//         });

//         return list;
//     }
//     onChangeSearchValue(name, value) {
//         if (value) {
//             this.searchOpt[name] = value;
//         }

//         // Do Search function..
//         this.custList = this.filterSearch();
//     }

//     onEditCustomer(item) {
//         this.custeditDlg.open();
//         this.editName = item.name;
//         this.editEmail = item.email;
//         this.editPhoneNumber = item.phoneNumber;
//         this.editContactName = item.contactName;
//         this.editState = item.state;
//         this.editCity = item.city;
//         this.editStreet = item.street;
//         this.ZipCode = item.ZipCode;
//         this.teststatus = item.status;

//         // this.customer = item;
//         // let email=item.email;
//         // let id =item.id;
//         // let name=item.name;
//         // let phoneNumber=item.phoneNumber;

//         //  this.router.navigate(['main/customeredit',{'id':id,'email':email,'name':name,'phoneNumber':phoneNumber,'contactName':this.customer.contactName,'state':this.customer.state}]);
//         // this.router.navigate(['main/customeredit']);

//     }

//     onCancelEditCustomer() {
//         this.custeditDlg.close();
//     }
//     onConfirmEditCustomer() {

//     }
// }
