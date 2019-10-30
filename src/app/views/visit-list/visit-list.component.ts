import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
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
import { throwIfAlreadyLoaded } from '../../core/module-import-guard';

@Component({
    selector: 'app-visit-list',
    templateUrl: './visit-list.component.html',
    styleUrls: ['./visit-list.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class VisitListComponent {

    @ViewChild('custDlg') custDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;
    @ViewChild('viewDlg') viewDlg: ModalComponent;
    @ViewChild('updatejobDlg') updatejobDlg: ModalComponent;
    public customerList: Array<any> = [];
    public config: ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    customer: any;
    info: any = {};
    selectcustomer: any = '';
    selecttechnician: any = '';
    selecttype: any = '';
    date: any;
    selectedValue: any = "";
    public isEnabled: boolean = true;
    //new api
    title: any;
    jobTypeData: any;
    dateTime: any;
    technicianId: any;
    customerId: any;
    jobTypeId: any;
    jobData: any;
    technicianData: any;
    customerdata: any;
    tech_Id: any;
    cust_Id: any;
    jobtype_id: any;
    dateformate: any;
    job_Id:any;
    status:any;
    id:any;
    comment:any;
    jobId:any;
    statusName=[{name:"Pending",status:"0"},
    {name:"Started",status:"1"},
    {name:"Finished",status:"2"}]
    statusTitle:any;
    status_id:any;
    editable:any;
    check_date:any;
    customer_name = "";
   
       customername: '';
    jobList: Array<any> = [];
    Employeedata:any;
    employee_id:any;
    flag:any;
    AllGroupData:any;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private router: Router,
        private userInfo: UserService,
        private mdToast: ToasterService,
        private location: Location,
        public apiProvider: ApiProvider,
        public route: ActivatedRoute
    ) {

        //this.customer_name = this.route.snapshot.queryParams["customer"];

        console.log("#########")
        console.log(this.customer_name);

        this.getJob(this.route.snapshot.queryParams["customer"]);
        this.getType();
        this.getTechnician();
        this.getCustomer('true', 'false')
        this.getAllEmployee();
        this.getAllEmployeeForJob();
    }
    getJob(name) {
        this.customer_name = name;
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getJob().subscribe(response => {
            console.log("response", response);

            if(this.customer_name != undefined){
                this.jobData = response['jobs'];
              this.jobList= this.filterSearch()
                console.log("job Data",this.jobData)
            }else{
                this.jobList = response['jobs'];
                console.log("jobLisst ",this.jobList)
            } 
        })
    }
    getAllEmployeeForJob(){
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getAllEmployeeForJob().subscribe(response => {
            console.log("employee",response);
            if (response['status'] == '1') {
                this.AllGroupData = response['employees']
            }
            
        })
    }
    getAllEmployee(){
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getAllEmployee().subscribe(response=>{
            console.log("All employee",response['employees'])
            // if (response['status'] == '1') {
                this.Employeedata = response['employees']
            // }
        })
    }
    //new api
    getType() {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getJobType().subscribe(response => {
            // this.createType();
            console.log("response", response);
            this.jobTypeData = response['types'];
        })
    }
    getTechnician() {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getTechnician().subscribe(response => {
            console.log("tech data", response);
            if (response['status'] == '1') {
                this.technicianData = response['users'];
            }
        })
    }
    getCustomer(includeActive, includeNonActive) {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let params = {
            includeActive: includeActive,
            includeNonActive: includeNonActive,
        }
        console.log("params", params);
        this.apiProvider.getCustomer(params).subscribe(response => {
            console.log('customer response----------', response)
            if (response['status'] == '1') {
                console.log("customer data", response['customers'])
                this.customerdata = response['customers']
            }
        })
    }

    // createType() {
    //     this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
    //     let params = {
    //         title: this.title
    //     }
    //     this.apiProvider.createJobType(params).subscribe(response => {
    //         console.log("jobtype", response);
    //     })
    // }

    onCancelVisitor() {
        this.dateTime='';
        this.technicianId='';
        this.customerId='';
        this.jobId='';
        this.custDlg.close();
    }
    goToVisitList() {
        this.flag = 0;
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
    addTech(event: any) {
    }
    addCustomer(event: any) {
    }
    addjob(event: any) {
    }
    addstatus(event: any) {
    }
    addEmployee(event:any){

    }
    formatDate(date) {
        var today = new Date(date);
        var dd = today.getDate();
        var mm = today.getMonth() + 1;
        var yyyy = today.getFullYear();
        var HH = today.getHours();
        if (dd < 10)
            dd = 0 + dd
        if (mm < 10)
            mm = 0 + mm
        return mm + '/' + dd + '/' + yyyy
        
    }
    formatTime(time) {
        var dateTime=time.substring(11,16);
        var hourEnd = dateTime.indexOf(":");
        var H = +dateTime.substr(0, hourEnd);
        var h = H % 12 || 12;
        var ampm = H < 12 ? " AM" : " PM";
        time = h + dateTime.substr(hourEnd,3) + ampm;
        // time = h  + ampm;
        

     
        return  time;
        // var today = new Date(time);
        // console.log("dateeeeeeeeeeeeeeeeeeeee",time)
        // console.log("today",today)
        // var HH = today.getHours();
        // var MM = today.getMinutes();
        // // var hh = HH % 12;
        // var ampm = HH > 12 ? 'PM' : 'AM';
        // return HH + ':' + MM + ' ' + ampm

    
    }
    onConfirmVisitor() {
        // this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        // let param = {
        //     dateTime:this.dateTime,
        //     technicianId: this.employee_id,
        //     customerId: this.cust_Id,
        //     jobTypeId: this.jobtype_id
        // }
        // console.log("datetime", this.dateTime)
        // this.apiProvider.createJob(param).subscribe(response => {
        //     console.log("job response", response)
        //     if (response['status'] == '1') {
        //         this.toast(response['message'], "success");
        //         this.getJob(this.route.snapshot.queryParams["customer"]);
        //     } else {
        //         this.toast(response['message'], "failed");
        //     }
        // })
        if(this.flag){
            this.updateJob();
        }else{
            this.addJobToServer();
        }
        this.custDlg.close();
    }

    showReport(item) {
        console.log("show report");
        console.log("jobitem ========", item);
      
        let technicianName = item['technician']['profile']['displayName'];
        let type = item['type']['title']
        let dateTime = item['dateTime']
        let customer = item['customer']['info']['name']
        let comment = item['comment'];
        let companyName =item['company']['info']['companyName'];
        this.router.navigate(['/main/viewreport'], { queryParams: { "technicianName": technicianName, "type": type, "dateTime": dateTime, "customer": customer, "comment":comment ,"companyName":companyName}, skipLocationChange: true });
    }
    goBack() {
        this.location.back();
    }
    select(name) {
        console.log(name);
        var id = this.technicianData.find(x => x.profile.displayName == name);
        this.tech_Id = id._id;
    }
    selectCustomer(name) {
        console.log(name);
        var id = this.customerdata.find(x => x.info.name == name);
        this.cust_Id = id._id;
        console.log(id._id);
    }

    selectType(name) {
        console.log(name);
        var id = this.jobTypeData.find(x => x.title == name);
        this.jobtype_id = id._id;
        console.log(id._id);
    }
    // selectJob(id){
    //     console.log("job id",id);
    //     var id = this.jobData.find(x => x._id == id);
    //     this.job_Id =id._id
    // }
    selectStatus(name){
    console.log(name)
    var statusTitle=this.statusName.find(x => x.name == name)
    console.log("statusTitle",statusTitle)
    this.status_id =statusTitle.status
    console.log("status",this.status_id)
    }
    selectEmployee(name)
    {
        console.log("employee bnameeee",name);
        var id = this.Employeedata.find(x => x.profile.displayName == name);
        this.employee_id = id._id;
        console.log("employeeee iIDdddddd",id._id);
    }

    onEditJob(item){
        console.log(item);
        // this.updatejobDlg.open();
        this.job_Id=item._id
        console.log("job iddd",this.job_Id)
        this.dateTime =  item.dateTime.toString().substring(0, 16);
        console.log("date time edit",this.dateTime)
        this.technicianId =item.technician != undefined ?item.technician.profile.displayName : '';
        this.employee_id = item.technician._id;
        this.customerId = item.customer!= undefined ? item.customer.info.name : '';
        this.jobTypeId = item.type!= undefined ? item.type.title : '';
        this.flag = 1;
        this.custDlg.open();
    }
    
    onConfirmJob(){
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let param = {
            jobId :this.job_Id,
            status: this.status_id,
            comment:this.comment//this.jobData['comment']
        }
        // let param = new FormData();
        // param.append("jobId", this.job_Id);
        // param.append("status",this.status);
        // param.append("comment",this.comment);
        this.apiProvider.updateJob(param).subscribe(response =>{
            console.log("update joob ",response)
            if (response['status'] == '1') {
                this.toast(response['message'], "success");
                this.getJob(this.route.snapshot.queryParams["customer"]);
            } else {
                this.toast(response['message'], "failed");
            }
        })
        this.updatejobDlg.close();
    }
    onCancelJob(){
        this.updatejobDlg.close();
    }
    filterSearch(){
        console.log("customer",this.customer_name.toLowerCase())
        let list=[]
        list = this.jobData.filter((item) => {
            return (item.customer.info.name.toLowerCase() === this.customer_name.toLowerCase());
        })
        
        console.log("dataa",this.jobData)
        console.log("list",list)
        return list;
        
        }
        addJobToServer() {
                this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
            let param = {
                dateTime:this.dateTime,
                technicianId: this.employee_id,
                customerId: this.cust_Id,
                jobTypeId: this.jobtype_id
            }   
            console.log("datetime addd" , this.dateTime)
            this.apiProvider.createJob(param).subscribe(response => {
                console.log("job response", response)
                if (response['status'] == '1') {
                    this.toast(response['message'], "success");
                    this.getJob(this.route.snapshot.queryParams["customer"]);
                } else {
                    this.toast(response['message'], "failed");
                }
            })
        }
        
    updateJob() {
        //new api
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let param = {
            dateTime:this.dateTime,
            technicianId: this.employee_id,
            jobId: this.job_Id
        }
    

        this.apiProvider.editJob(param).subscribe(response => {
            if (response['status'] == '1') {
                debugger;
                this.toast(response['message'], "success");
                this.getCustomer("true", "false");
                //this.toast(response['message'], "danger");
                this.getJob(this.route.snapshot.queryParams["customer"]);
            
            }else{
                this.toast(response['message'], "danger");
            }
            this.dateTime='';
            this.technicianId='';
            this.customerId='';
            this.jobId='';
        })
    }
    onEditCustomer(item){
      
    }
}
