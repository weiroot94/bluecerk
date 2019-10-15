import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { UserService} from './shared/users/user.service';
import { StorageService } from './shared/storage/storage.service';
import { ColorsService } from '../app/shared/colors/colors.service';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {ngxZendeskWebwidgetModule, ngxZendeskWebwidgetConfig,ngxZendeskWebwidgetService} from 'ngx-zendesk-webwidget';

//import { ModalComponent } from './modal/modal.component';


@Component({
  // tslint:disable-next-line
  providers: [UserService,StorageService,ColorsService],
  selector: 'body',
  template: '<router-outlet></router-outlet>'
})
export class AppComponent implements OnInit {
 
  constructor(private router: Router,private ngxZendeskWebwidgetService: ngxZendeskWebwidgetService, private user:UserService) { 
    ngxZendeskWebwidgetService.identify({
      name: 'Tester',
      email: 'websitedesignanddeveloper@gmail.com'
     })
     ngxZendeskWebwidgetService.show();
     ngxZendeskWebwidgetService.setSettings({
      webWidget
  : {
      color
  : { theme: '#78a300' }
    }
  })
    // ngxZendeskWebwidgetService.activate();
  }

  ngOnInit() {

    console.log("APP COMPONENT");

    var isStored = this.user.getUserData('userInfo'); //this.user.getUserData('userInfo')
    console.log(isStored);
    if(isStored){
      this.router.navigate(['/dashboard']);
    }


    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0);
    });
  }
}
export class ZendeskConfig extends ngxZendeskWebwidgetConfig {
  accountUrl: 'app.blueclerk.zendesk.com';
  beforePageLoad(zE) {
    zE.setLocale('en');
    zE.hide();
  }
 
  
}