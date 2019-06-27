import { Component, OnDestroy, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { navItems, navTech , navItemsTechManager, navItemsGym, navItemsManufacture/*, navMainItems*/} from '../../_nav';
import Swal from 'sweetalert2';
import { UserService } from '../../shared/users/user.service';
import { Router } from '@angular/router';
import { userInfo } from 'os';

@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html'
})
export class DefaultLayoutComponent implements OnDestroy {
  public navItems :any;
  public sidebarMinimized = true;
  private changes: MutationObserver;
  public element: HTMLElement;
  constructor(public router:Router,private user:UserService , @Inject(DOCUMENT) _document?: any) {
debugger;
    console.log("======>");
    console.log(this.user.getUserInfo('type'))
    if(this.user.getUserInfo('type')== 1)
    {
      this.navItems= navItemsTechManager;
    }
    else if(this.user.getUserInfo('type') == 6)
    {
      this.navItems = navItemsManufacture;
    }
    else if(this.user.getUserInfo('type') == 2 ||this.user.getUserInfo('type') == 5)
    {
      this.navItems = navItemsGym;
    }
    else if(this.user.getUserInfo('type') == 0){
    this.navItems = navTech;
    }else if(this.user.getUserInfo('type') == -1){
      this.navItems = navTech;//navMainItems;
    }
    else{
    this.navItems = navItems;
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

  logOut(){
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
      debugger;
      if (result.value) {
        console.log("I am logout.");
        this.user.clearUserInfo();
        //this.location.replaceState('/');
          this.router.navigate(['/login']);
         
      }
    })
  }

  ngOnDestroy(): void {
    this.changes.disconnect();
  }
}
