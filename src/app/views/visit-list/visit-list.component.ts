import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild,ViewEncapsulation } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
 import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { threadId } from 'worker_threads';
 import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
 import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';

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
    items = [
        {'id':1, 'name':'Maintenance'}, 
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


    //new api
     title:any;
     jobTypeData:any;
     dateTime:any;
     technicianId:any;
     customerId:any;
     jobTypeId:any;
     jobData:any;
     technicianData:any;
     customerdata:any;
     tech_Id:any;
     cust_Id:any;
     jobtype_id:any;
     dateformate:any;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private location: Location,
        public apiProvider:ApiProvider
    ) {
    //     this.refreshTech();
    //    this.refreshCustomer(1) ;
       this.getType();
       this.getTechnician();
       this.getJob();
    //    this.jobData=JSON.parse(userInfo.getUserData('userInfo'));
       this.getCustomer('true','false')
    }
    getJob(){
        this.apiProvider.apitoken= JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getJob().subscribe(response =>{
        console.log("response", response);
        this.jobData=response['jobs'];
        })
    }

    //new api
    getType(){
        this.apiProvider.apitoken= JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getJobType().subscribe(response =>{
            this.createType();
        console.log("response", response);
        this.jobTypeData=response['types'];
        })
       
    }  
    getTechnician(){
        this.apiProvider.apitoken=JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getTechnician().subscribe(response =>{
            console.log("tech data",response);
            if(response['status']=='1'){
                this.technicianData=response['users'];
            }
        })
    }
    getCustomer(includeActive,includeNonActive){
        this.apiProvider.apitoken =JSON.parse(this.userInfo.getUserData('token'));
        let params={
           includeActive :includeActive,
           includeNonActive:includeNonActive,
        }
        console.log("params",params);
        this.apiProvider.getCustomer(params).subscribe(response =>{
               console.log('customer response----------',response)
               if(response['status'] == '1'){
                   console.log("customer data",response['customers'])
                   this.customerdata=response['customers']
                
               }
        })

    }

    createType(){
        this.apiProvider.apitoken= JSON.parse(this.userInfo.getUserData('token'));
        let params={
            title:this.title
        }
        this.apiProvider.createJobType(params).subscribe(response =>{
            console.log("jobtype",response);
        })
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
    formatDate(date){
        // console.log("date" ,(date.substring(0,10)))
        // this.dateformate=(new Date(date))

        var today = new Date(date);
        var dd = today.getDate();
        var mm = today.getMonth() + 1;
        var yyyy = today.getFullYear();
        var HH =today.getHours();
        var MM =today.getMinutes();
        var hh = HH % 12;
        var ampm = HH >12 ? 'PM' : 'AM';
        if (dd < 10)
        dd = 0 + dd
    if (mm < 10)
        mm = 0 + mm
    return  mm + '/' + dd + '/' + yyyy + ' '+ ' ' + hh +':'+ MM + ' '+ ampm
  
        // return (date.substring(0,10))
     
    }
    onConfirmVisitor(){
       this.apiProvider.apitoken=JSON.parse(this.userInfo.getUserData('token'));

       let param={
        dateTime:this.dateTime,
        technicianId:this.tech_Id,
        customerId:this.cust_Id,
        jobTypeId:this.jobtype_id
       }
       console.log("datetime",this.dateTime)
       this.apiProvider.createJob(param).subscribe(response =>{
        console.log("job response",response)
        if(response['status']=='1'){
            this.toast("Job created successfully!", "success");
            this.getJob();
          
        
        }
        else   if(response['status']=='0'){
            this.toast("Parameters are missing!", "danger");
        }
       })

        this.custDlg.close();
        // this.selectcustomer= this.customername;
        // this.selecttechnician= this.techname;
        // this.selecttype=this.countries;
        // this.selectedValue=this.bsValue;
        // console.log("selectcustomer",this.selectcustomer)
    }
    showReport(item){
        console.log("show report");
        console.log("jobitem ========",item);
       let technicianName = item['technician']['profile']['displayName'];
        let type =item['type']['title']
        let dateTime=item['dateTime']
        let customer=item['customer']['info']['name']                                               
        this.router.navigate(['/main/viewreport'],{ queryParams: {"technicianName": technicianName,"type":type,"dateTime":dateTime,"customer":customer}, skipLocationChange: true });
        

    }     
    goBack() {
        this.location.back();
    }
    select(name){
        console.log(name);

        var id = this.technicianData.find(x => x.profile.displayName == name);
        this.tech_Id=id._id;

       
    }
    selectCustomer(name){
        console.log(name);

        var id = this.customerdata.find(x => x.info.name == name);
        this.cust_Id=id._id;
        console.log(id._id);
    }
    selectType(name){
        console.log(name);

        var id = this.jobTypeData.find(x => x.title == name);
        this.jobtype_id=id._id;
        console.log(id._id);
    }
}
