import { Component, OnDestroy, Inject ,ViewChild, ElementRef, OnInit} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import {
  navItems, navTech, navItemsTechManager, navItemsGym, navItemsManufacture, navItemsOfficeAdmin, MenuSubscriber, Menutechnician, MenuGlobalAdmin,/*, navMainItems*/
} from '../../_nav';
import Swal from 'sweetalert2';
import { UserService } from '../../shared/users/user.service';
import { Router } from '@angular/router';
import { userInfo } from 'os';

import { EnvVariables } from '../../service/env-variables';
import { Http } from '@angular/http';
import { StorageService } from '../../shared/storage/storage.service';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster'; import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
})
export class DefaultLayoutComponent implements OnDestroy{
  
  @ViewChild('productImg') productImg: ElementRef;
  public navItems: any;
  public sidebarMinimized = true;
  private changes: MutationObserver;
  public element: HTMLElement;

  public passwordC = '';
  public password = '';
  public confirmPassword = '';
  public err = "";
  public company: any;
  public config: ToasterConfig = new ToasterConfig({
    positionClass: 'toast-bottom-right'
  });

  //new api
  userdata: any;
  role: any;
  imageUrl:any;
  imagestored:any;
  fileContainer: any = null;
  subscription: any;
  
  public firstName = '';
  public lastName = '';
  constructor(private location: Location, public router: Router, private storage: StorageService,public apiProvider: ApiProvider,public http: Http, private mdToast: ToasterService, private user: UserService, @Inject(DOCUMENT) _document?: any,
  ) {
    this.password = user.getUserInfo('password');
    this.passwordC = user.getUserInfo('password');
    this.confirmPassword = user.getUserInfo('password');
    this.userdata = JSON.parse(user.getUserData('userInfo'));
    this.imageUrl = this.userdata['profile']['imageUrl'];
    console.log("image",this.imageUrl)
    this.role = this.userdata['permissions']['role'];

   // this.imagestored = this.user.getImgUrl() ? this.user.getImgUrl() : this.imageUrl;

    if( this.user.profilePicture != undefined){

      this.user.profilePicture.subscribe(result => { 
        console.log("I am called");
        this.userdata = JSON.parse(user.getUserData('userInfo'));
        this.imageUrl = this.userdata['profile']['imageUrl'];
      })
    }
 
    this.subscription = this.user.getNavChangeEmitter()
      .subscribe(item => {
        console.log(item);
      });
  
    // if(this.user.getUserInfo('type')== 1)
    // {
    //   this.navItems= navItemsTechManager;
    // }
    // else if(this.user.getUserInfo('type') == 6)
    // {
    //   this.navItems = navItemsManufacture;
    // }
    // else if(this.user.getUserInfo('type') == 2 ||this.user.getUserInfo('type') == 5)
    // {
    //   this.navItems = navItemsGym;
    // }
    // else if(this.user.getUserInfo('type') == 0){
    // this.navItems = navTech;
    // }else if(this.user.getUserInfo('type') == -1){
    //   this.navItems = navTech;//navMainItems;

    // }else{ 
    //   if(this.user.getUserInfo('email') == 'officeadmin@gmail.com'){
    //     this.navItems = navItemsOfficeAdmin//navItems;
    //   }else  if(this.user.getUserInfo('email') == 'afrostyyul@gmail.com'){
    //     this.navItems = navTech;
    //   }
    //   else{
    //   this.navItems = navItems;
    //   }

    //new api
    if (this.role == 3) {
      this.navItems = MenuSubscriber;;
    } else if (this.role == 0 || this.role == 1 || this.role == 2) {
      this.navItems = Menutechnician;
    } else if (this.role == 4) {
      this.navItems = MenuGlobalAdmin
    }

    this.changes = new MutationObserver((mutations) => {
      this.sidebarMinimized = _document.body.classList.contains('sidebar-minimized');
    });
    this.element = _document.body;
    this.changes.observe(<Element>this.element, {
      attributes: true,
      attributeFilter: ['class']
    });
  }
  
  logOut() {
    Swal.fire({
      title: '<strong>Log Out</strong>',
      type: 'info',
      html:
        '<h5>Are you sure you want to log out?</h5>',
      showCloseButton: false,
      showCancelButton: true,
      focusConfirm: false,
      confirmButtonAriaLabel: 'Yes',
      cancelButtonAriaLabel: 'No',
    }).then((result) => {
      if (result.value) {
        this.user.clearUserInfo();
        //this.location.replaceState('/');
        this.router.navigate(['/login']);
      }
    })
  }

  onUpdatePassword() {
    this.err = '';
    if (this.password == this.passwordC) {
      this.err = 'Current password and New password!';
      return;
    }
    else if (this.passwordC != this.confirmPassword) {
      this.err = 'NewPassword and Confirm password not match'
    }
    var strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
    let check = strongRegex.test(this.passwordC);
    if (!check) {
      this.err = 'Password must contains at least one uppercase, lowercase, number and special character, must be at least eight (8) characters.';
      return;
    }
    else {
      this.updatePassword();
    }
  }
  updatePassword() {
    let params = {
      UserId: this.user.getUserInfo('id'),
      Token: this.user.getUserInfo('token'),
      Password: this.passwordC,
    };
    let url = EnvVariables.SERVER_ADDR + EnvVariables.CHANGE_PASSWORD;
    this.http.post(url, params).subscribe(response => {
      let result = response.json();
      if (result.Success == true) {
        this.user.updateUserInfo('password', this.passwordC);
        this.toast("Password Changed Successfully !", "success");
        let url1 = EnvVariables.SERVER_ADDR + EnvVariables.CHANGE_PASSWORD_MAIL;
        this.http.post(url1, params).subscribe(data => {
          let result1 = data.json();
          if (result1.Success == true) {
            this.toast("Mail Sent to you !", "success");
          }
        })
      } else {
        this.toast("Failed to Update Password!", "failed");
      }
    }, error => {
      this.toast("Error on http request!", "failed");
    });
  }
  public toast(text, type) {
    var toast: Toast = {
      type: type,
      title: text,
      showCloseButton: true
    };
    this.mdToast.pop(toast);
  }
  ngOnDestroy(): void {
    this.changes.disconnect();
  }
  goToProfile() {
    this.router.navigate(['/profile']);
  }
  goBack() {
    this.location.back();
  }
  

}