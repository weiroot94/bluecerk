import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { UserService} from './shared/users/user.service';
import { StorageService } from './shared/storage/storage.service';


@Component({
  // tslint:disable-next-line
  providers: [UserService,StorageService,ToasterService],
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
