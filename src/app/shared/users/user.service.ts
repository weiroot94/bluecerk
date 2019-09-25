import { Injectable } from '@angular/core';

@Injectable()
export class UserService {

    private email = '';
    private id = '';
    private userType = '';
    private token = '';
    private stripeAccountId = '';
    info = {};
    user ={};


    constructor() { 
        this.loadUserInfo();
    }

    setUserInfo(userInfo, isGlobal) {
        // console.log('User information', userInfo);
        this.clearUserInfo();
        this.info = userInfo;
        
        /*if(isGlobal) {
            this.saveDataToGlobal();
        } else {
            this.saveDataToLocal();
        }*/

        this.saveDataToGlobal();
        this.saveDataToLocal();
    }

    setCardInfo(street, city, state, zipCode, nameOnCard, customerId) {
        this.loadUserInfo();
        this.info['card_street'] = street;
        this.info['card_city'] = city;
        this.info['card_state'] = state;
        this.info['card_zip_code'] = zipCode;
        this.info['card_name'] = nameOnCard;
        this.info['account_id'] = customerId;
        this.saveDataToGlobal();
        this.saveDataToLocal();
    }

    loadUserInfo() {
        this.loadDataFromLocal();
        if(this.info ) {
            let token = this.info['token'];
            if(token == '' || token == undefined) {
                this.loadDataFromGlobal();
            }
        }
        else {
            this.loadDataFromGlobal();
        }
     

    }

    updateUserInfo(key, info) {
        let isGlobal = false;
        let userInfo = this.getDataFromLocal('info');
        if(!userInfo) {
            isGlobal = true;
            userInfo = this.getDataFromGlobal('info');
        }

        if(userInfo) {
            userInfo[key] = info;
        }
        this.setUserInfo(userInfo, isGlobal);
    }

    getUserInfo(key) {
        this.loadUserInfo();

        console.log("USerIInfo",this.info);
        
        if(this.info) {
            return this.info[key];
        } else {
            return undefined;
        }
    }

    clearUserInfo() {
        this.info = {};
        this.saveDataToLocal();
        this.saveDataToGlobal();
    }

    setStripeAccountId(stripeAccountId) {
        this.stripeAccountId = stripeAccountId;
        this.saveDataToGlobal();
        this.saveDataToLocal();
    }

    saveDataToGlobal() {
        var localData : any = localStorage.getItem('lm_admin');
        if(localData) {
            localData = JSON.parse(localData);
        } else {
            localData = {};
        }

        localData = {
            info: this.info,
        };
        localStorage.setItem('lm_admin', JSON.stringify(localData));
    }

    saveDataToLocal() {
        var localData : any = sessionStorage.getItem('lm_admin');
        if(localData) {
            localData = JSON.parse(localData);
        } else {
            localData = {};
        }

        localData = {
            info: this.info
        };
        sessionStorage.setItem('lm_admin', JSON.stringify(localData));
    }

    loadDataFromGlobal() {
        this.info = this.getDataFromGlobal('info');
    }

    loadDataFromLocal() {
        this.info = this.getDataFromLocal('info');
    }

    getDataFromGlobal(key) {
        let data = JSON.parse(localStorage.getItem('lm_admin'));

        if(!data){
            return undefined;
        }

        if(key){
            if(data[key]){
                return data[key];
            } else {
                return undefined;
            }
        }

        return data;
    }

    getDataFromLocal(key) {
        let data = JSON.parse(sessionStorage.getItem('lm_admin'));

        if(!data){
            return undefined;
        }

        if(key){
            if(data[key]){
                return data[key];
            }else{
                return undefined;
            }
        }

        return data;
    }
    setUserdata(userData){
        this.clearUserInfo();
        //this.user = userData;

        localStorage.setItem('token', JSON.stringify(userData));
       
        // this.saveDataToGlobal();
        // this.saveDataToLocal();
    }
    getUserData(key) {
        // this.loadUserInfo();

        // console.log("USerIInfo",this.info);
        
        // if(this.info) {
        //     return this.user[key];
        // } else {
        //     return undefined;
        // }

       return localStorage.getItem(key);

    }
    setUserinformation(userData){
        this.clearUserInfo();
        localStorage.setItem('userInfo', JSON.stringify(userData));
    }
  
  

    }


