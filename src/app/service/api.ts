import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders, HttpParams } from '@angular/common/http';
import { StorageService } from '../shared/storage/storage.service';
import { UserService } from '../shared/users/user.service';
import { userInfo } from 'os';
import { Http2SecureServer } from 'http2';
@Injectable({
    providedIn: 'root',
  })
export class ApiProvider {
    Base_URL= "https://blueclerk-node-api.deploy.blueclerk.com/api/v1";//"http://blueclerk-node-api.deploy.blueclerk.com:3006/api/v1";
    apitoken='';
    constructor(private http: HttpClient ) {
    }
    getIndustry(){
        // let headers = new HttpHeaders({
        //     'Content-Type': 'application/json'
        // });
        // let options = {
        //     headers: headers
        // };
        return this.http.post(this.Base_URL+"/getIndustries",null);
    }

    signUp(param){
        let headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        let options = {
            headers: headers
        };
        return this.http.post(this.Base_URL+"/signup",param,options)
    }
   login(param){
        let headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        let options = {
            headers: headers
        };
        return this.http.post(this.Base_URL+"/login",param,options)
    }

    createEquipmentType(param){

        //this.apitoken = JSON.parse(this.userInfo.getUserData());

        let headers = new HttpHeaders({
            'Content-Type': 'application/json',
            "Authorization":this.apitoken//JSON.parse(this.userInfo.getUserData())
        });
        let options = {
            headers: headers
        }
        return this.http.post(this.Base_URL+"/createEquipmentType",param,options)
    }
    getEquipmentTypes(title){
        let headers = new HttpHeaders({
            // 'Content-Type': 'application/json',
            "Authorization":this.apitoken//JSON.parse(this.userInfo.getUserData())
        });
        let options = {
            headers: headers
        };
        return this.http.post(this.Base_URL+"/getEquipmentTypes",title,options);
    }
    createEquipmentBrand(title){
        let headers = new HttpHeaders({
            'Content-Type': 'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers: headers
        };
        return this.http.post(this.Base_URL+"/createEquipmentBrand",title,options);
    }
    getEquipmentBrand(title){
        let headers = new HttpHeaders({
            'Content-Type': 'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers: headers
        };
        return this.http.post(this.Base_URL+"/getEquipmentBrands",title,options)
    }
    createCustomer(data){
        let headers = new HttpHeaders({
            'Content-Type': 'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
    


        return this.http.post(this.Base_URL+"/createCustomer",data,options)
    }
    getCustomer(param){
        let hearders= new HttpHeaders({
            'Content-Type': 'application/json',
            "Authorization":this.apitoken
        })
        let options={
            headers:hearders
        }
        return this.http.post(this.Base_URL+"/getCustomers",param,options)
    }
    createManager(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/createManager",param,options)
    }
    getManager(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getManagers",null,options)
    }
    createTechnician(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/createTechnician",param,options)
    }
    getTechnician(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getTechnicians",null,options)
    }
    createOfficeAdmin(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/createOfficeAdmin",param,options)
    }
    getOfficeAdmin(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getOfficeAdmins",null,options)
    }
    updateProfile(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/updateProfile",param,options)
    }
    changePassword(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/changePassword",param,options)
    }
    updateCompanyProfile(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/updateCompanyProfile",param,options)
    }
    createJobType(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/createJobType",param,options)
    }
    getJobType(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getJobTypes",null,options)
    }
    createJob(params){
    //     let headers = new HttpHeaders({
    //         // 'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8',
    //         'Content-Type':'application/json',
    //         "Authorization":this.apitoken
    //     })
    //     let options ={
    //         headers:headers
    //     };
        
    //     return this.http.post(this.Base_URL+"/createJob",param,options)
    // }
        let headers = new HttpHeaders({
            'Content-Type':'application/x-www-form-urlencoded',//'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };

        let param = new HttpParams({
            fromObject:{
                dateTime :params.dateTime,
                technicianId: params.technicianId,
                customerId :params.customerId,
                jobTypeId: params.jobTypeId,
                description:params.description,
                //equipmentId: params.equipmentId
            }
        });    

        return this.http.post(this.Base_URL+"/createJob",param,options)
    }
    getJob(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getJobs",null,options)
    }

    getJobDetails(jobId){

        let headers = new HttpHeaders({
            'Content-Type':'application/x-www-form-urlencoded',//'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };

        let param = new HttpParams({
            fromObject:{
                jobId
            }
        });

        return this.http.post(this.Base_URL+"/getJobDetails",param,options)

    }

    getImage(param){
        let headers = new HttpHeaders({
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/uploadImage",param,options)
    }
    createCustomerEquipment(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/createCustomerEquipment",param,options)
    }
    getCustomerEquipment(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getCustomerEquipments",param,options)
    }
    createGroup(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/createGroup",param,options)
    }
    getGroups(){
        let headers = new HttpHeaders({
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getGroups",null,options)
    }
    deleteGroup(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/deleteGroup",param,options)
    }
    createCompanyEquipment(data){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        
        // let param = new FormData();
        // param.append('model',data.model);
        // param.append('serialNumber',data.serialNumber);
        // param.append('typeId',data.type_Id);
        // param.append('brandId',data.brand_Id);
        // param.append('imageUrl',data.imageUrl);
        // param.append('nfcTag',data.nfcTag);
        // param.append('street',data.street);
        // param.append('qrCode',data.qrCode);
   
        return this.http.post(this.Base_URL+"/createComapnyEquipment",data,options)
    }
    getCompanyEquipment(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getCompanyEquipments",null,options)
    }
    updateJob(params){
        let headers = new HttpHeaders({
            'Content-Type':'application/x-www-form-urlencoded',//'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };

        let param = new HttpParams({
            fromObject:{
                jobId :params.jobId,
                status: params.status,
                comment:params.comment
            }
        });    

        return this.http.post(this.Base_URL+"/updateJob",param,options)
    }
    Inventory(params){
        let headers = new HttpHeaders({
            'Content-Type':'application/x-www-form-urlencoded',//'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        let param= new HttpParams({
            fromObject:{
                dateTime:params.dateTime,
                nfcTags:params.nfcTags,
                qrCodes:params.qrCodes
            }
        });
        return this.http.post(this.Base_URL+"/takeInventory",param,options)
    }
    addGroupManager(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/addGroupManager",param,options)
    }
    addGroupMember(params){
        let headers = new HttpHeaders({
            'Content-Type':'application/x-www-form-urlencoded',//'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };

        let param = new HttpParams({
            fromObject:{
                groupId :params.groupId,
                memberId: params.memberId,
            }
        });    

        return this.http.post(this.Base_URL+"/addGroupMember",param,options)
    }
    removeMember(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/removeGroupMember",param,options)
    }
    updateCustomer(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/updateCustomer",param,options)
    }
    deleteEmployee(param){
        let headers=  new HttpHeaders({
            'Content-Type' :'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers : headers
        };
        return this.http.post(this.Base_URL+"/deleteEmployee",param,options)
    }
    getAllEmployee(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getAllEmployees",null,options)
    }
    editJob(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/editJob",param,options)
    }
    getAllEmployeeForJob(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getEmployeesForJob",null,options)
    }
    getCompanyCards(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getCompanyCards",null,options)
    }
    addCompanyCard(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/addCompanyCard",param,options)
    }
    placeOrder(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/placeOrder",param,options)
    }
    getTags(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getOrders",null,options)
    }
    removeCard(param){
        let headers = new HttpHeaders ({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/removeCompanyCard",param,options)
    }

    forgotPassword(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options ={
            headers:headers
        };
        return this.http.post(this.Base_URL+"/forgotPassword",param,options)
    }

    buySubscription(param){

        //this.apitoken = JSON.parse(this.userInfo.getUserData());

        let headers = new HttpHeaders({
            'Content-Type': 'application/json',
            "Authorization":this.apitoken//JSON.parse(this.userInfo.getUserData())
        });
        let options = {
            headers: headers
        }
        return this.http.post(this.Base_URL+"/buySubscriptions",param,options)
    }

    getManagerPermission(){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/getManagerPermissions",null,options)
    }
    upDateUserPermissions(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:headers
        };
        return this.http.post(this.Base_URL+"/updateUserPermissions",param,options)
    }
    getTechnicianPermission(){
        let hearders = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = {
            headers:hearders
        };
        return this.http.post(this.Base_URL+"/getTechPermissions",null,options)
    }
    activeEmployee(param){
        let headers = new HttpHeaders({
            'Content-Type':'application/json',
            "Authorization":this.apitoken
        })
        let options = { 
            headers:headers
        };
        return this.http.post(this.Base_URL+"/activateEmployee",param,options)
    }
   
}
