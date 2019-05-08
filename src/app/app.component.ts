import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { ToastrService,ToastrConfig } from 'ngx-toastr';
import { UserService} from './shared/users/user.service';
import { StorageService } from './shared/storage/storage.service';
import { ColorsService } from '../app/shared/colors/colors.service';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';


import { ModalComponent } from './modal/modal.component';


@Component({
  // tslint:disable-next-line
  providers: [UserService,StorageService,ToastrService,ColorsService],
  selector: 'body',
  template: '<router-outlet></router-outlet>'
})
export class AppComponent implements OnInit {
 
  constructor(private router: Router) { }

  ngOnInit() {
    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0);
    });
  }
}
