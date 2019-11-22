import { Component, OnDestroy, Inject, ViewChild, ElementRef, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MenuSubscriber, Menutechnician, MenuGlobalAdmin} from '../../_nav';
import Swal from 'sweetalert2';
import { UserService } from '../../shared/users/user.service';
import { Router } from '@angular/router';
import { Http } from '@angular/http';
import { StorageService } from '../../shared/storage/storage.service';
import { ToasterService} from 'angular2-toaster';
 import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
import {MatMenuModule} from '@angular/material/menu';
@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
})
export class DefaultLayoutComponent implements OnDestroy {

  @ViewChild('productImg') productImg: ElementRef;
  public navItems: any;
  public sidebarMinimized = true;
  private changes: MutationObserver;
  public element: HTMLElement;
  public err = "";
  userdata: any;
  role: any;
  imageUrl: any;
    private isSide: boolean = false;
  constructor(private location: Location, public router: Router, private storage: StorageService, public apiProvider: ApiProvider, public http: Http, private mdToast: ToasterService, private user: UserService, @Inject(DOCUMENT) _document?: any,
  ) {
    
    this.changes = new MutationObserver((mutations) => {
      this.sidebarMinimized = _document.body.classList.contains('sidebar-minimized');
    });
    this.element = _document.body;
    this.changes.observe(<Element>this.element, {
      attributes: true,
      attributeFilter: ['class']
    });
  
    this.userdata = JSON.parse(user.getUserData('userInfo'));
    this.imageUrl = this.userdata['profile']['imageUrl']== "" ? "assets/img/user_avatar.png" : this.userdata['profile']['imageUrl'];
    console.log("image", this.imageUrl)
    this.role = this.userdata['permissions']['role'];

    if (this.user.profilePicture != undefined) {
      this.user.profilePicture.subscribe(result => {
        console.log("I am called");
        this.userdata = JSON.parse(user.getUserData('userInfo'));
        this.imageUrl = this.userdata['profile']['imageUrl'];
      })
    }
    if (this.role == 3) {
      this.navItems = MenuSubscriber;
    } else if (this.role == 0 || this.role == 1 || this.role == 2) {
      this.navItems = MenuSubscriber;//Menutechnician;
    } else if (this.role == 4) {
      this.navItems = MenuGlobalAdmin
    }
   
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
        //this.user.clearUserInfo();
        localStorage.removeItem('userInfo')
        //this.location.replaceState('/');
        this.router.navigate(['/login']);
      }
    })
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
  toggleSidebar() {
    console.log("render")
  //this.render.setElementClass("body","aside-menu-show",true);
  //this.render.addClass(event.target,"show");
  this.isSide = !this.isSide;
  var x = document.getElementsByClassName("custom-mob-menu");
  if(this.isSide){
      x[0].className += ' custom-mob-menu-show'
  }else{
      //x[0].className += ' aside-menu-show'
      x[0].classList.remove("custom-mob-menu-show");
  }
  

}
}