import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http, Headers } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';

import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
// import { navItems, navTech, navItemsTechManager, navItemsGym, navItemsManufacture/*, navMainItems*/ } from '../../_nav';
import { ThemeService } from 'ng2-charts';
import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
@Component({
    selector: 'app-role-techinician-list',
    templateUrl: './role-techinician-list.component.html',
    styleUrls: ['./role-techinician-list.component.scss']
})
export class RoleTechinicianListComponent {


    @ViewChild('addDlg',{static:false}) addDlg: ModalComponent;
    @ViewChild('confirmDlg',{static:false}) confirmDlg: ModalComponent;
    @ViewChild('confirmDeleteDlg',{static:false}) confirmDeleteDlg: ModalComponent;

    public userList: Array<any> = [];

    searchOpt: any = {
        name: '',
    };
    selTechManager: any = { "first_name": "" };

    public items: any = [];
    public techList: any = [];
    public navItems: any;
    public techname: any;
    public technicianList: Array<any> = [];
    public config: ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    technicianData:any;
    techSelectData:any;
    technicianId:any;
    technician_Id:any;
    technicianPermission:any;
    checkedValue:any=[];
    OnPermission:any=[];
    OffPermission:any=[];
    technicianValue:any;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private apiProvider:ApiProvider,
        fb: FormBuilder,
        private location: Location
    ) {
         this.getTechnicianPermission();
       this.getTechnician();
        // if (this.userInfo.getUserInfo('type') == 1) {
        //     this.navItems = navItemsTechManager;
        // }
        // else if (this.userInfo.getUserInfo('type') == 6) {
        //     this.navItems = navItemsManufacture;
        // }
        // else if (this.userInfo.getUserInfo('type') == 2 || this.userInfo.getUserInfo('type') == 5) {
        //     this.navItems = navItemsGym;
        // }
        // else if (this.userInfo.getUserInfo('type') == 0) {
        //     this.navItems = navTech;
        // } else if (this.userInfo.getUserInfo('type') == -1) {
        //     this.navItems = navTech;//navMainItems;
        // }
        // else {
        //     this.navItems = navItems;
        // }
        // for (let i = 0; i < this.navItems.length; i++) {
        //     if (!this.navItems[i].title) {
        //         this.items.push(this.navItems[i]);
        //     }
        // }
       
      
    }
   
    getTechnician() {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getTechnician().subscribe(response => {
            console.log("tech response",response)
            if (response['status'] == '1') {
                this.technicianData = response['users'];
                this.technicianList = this.technicianData;
            }
        })
    }

    getTechnicianPermission(){
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getTechnicianPermission().subscribe(response =>{
            console.log("technician Permission",response);
            if (response['status'] == '1') {
                this.technicianPermission = response['permissions']; 
                //this.OffPermission= response['permissions']; 
            } 
        })
    }
    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };

        this.mdToast.pop(toast);
    }
    
    selectEmployee(name) {
        if(name) {
        console.log("employee bnameeee", name);
        var id = this.technicianData.find(x => x.profile.displayName == name);
        console.log("techdata",id)
        this.techSelectData=id;
        console.log("techSelectData",this.techSelectData)
        this.technician_Id = id._id;
        this.getSelectedValue();
        console.log("tech iIDdddddd", this.technician_Id);
    }else{
        //this.getSelectedValue();
        this.checkedValue=this.technicianPermission['off']
        this.OffPermission = this.technicianPermission['on'].filter( function( el ) {
            return this.OnPermission.indexOf( el ) < 0;
        });

        console.log("OFF PERMISSiONS", this.OffPermission)
    }
   
    }

    isChecked(item){

        // console.log(item);
        // console.log(this.checkedValue);
       
        return  this.checkedValue.includes(item);
    }

    getSelectedValue(){

        console.log("ManagedSelectedData",this.techSelectData);
        this.technicianValue=this.techSelectData
        this.checkedValue=this.technicianValue['extraPermissions']['on']
        //console.log("string data",this.checkedValue.toString())
        this.OnPermission = this.technicianValue['extraPermissions']['on']
        console.log( this.technicianPermission['on'])
        console.log(this.OnPermission)
        console.log(this.OnPermission.includes(10));
        let that = this;
        this.OffPermission = this.technicianPermission['on'].filter( function( el ) {
            return that.OnPermission.indexOf( el ) < 0;
        });
        console.log("Value checked",this.checkedValue)
    }
    callChecked(item){
        let that =this;
        console.log("i",item);
        if(!this.OnPermission.includes(item)){
            this.OnPermission.push(item);
        }else{
            //this.OnPermission.splice(item,1); 
            //this.OnPermission.pop(item);
            this.OnPermission = this.OnPermission.filter( function( el ) {
                return that.OnPermission.indexOf( el ) < 0;
            });

        }
        
        console.log("checkedData",this.OnPermission)
        console.log("checkedValue",this.checkedValue)

        // let that = this;
        this.OffPermission = this.technicianPermission['on'].filter( function( el ) {
            return that.OnPermission.indexOf( el ) < 0;
        });
        console.log("Value checked",this.OffPermission)

    }
    updateUserPermissions(){
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let param={
            employeeId:this.technician_Id,
            onPermissions:this.OnPermission.toString(),
            offPermissions :this.OffPermission.toString()

        }
        console.log("param",param)
        this.apiProvider.upDateUserPermissions(param).subscribe(response =>{
            console.log("tech Permission",response);
            if (response['status'] == '1') {
                this.toast(response['message'],'success');
                this.getTechnicianPermission(); 
                
            } else{
                this.toast(response['message'],'failed');
            }
        })
    }
    filterSearch() {
        let list = [];
        this.techList.map(item => {
            if (this.searchOpt.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
                return;
            }
            list.push(item);
        });
        return list;
    }
    addtechnician(event: any) {
        this.technicianList = this.filterSearch();
    }
}