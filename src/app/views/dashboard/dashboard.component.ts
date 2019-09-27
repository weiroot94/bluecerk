import { Component, ViewEncapsulation } from '@angular/core';
import { DragulaService } from 'ng2-dragula';
import { UserService } from '../../shared/users/user.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import dragula from 'dragula';
@Component({
  templateUrl: 'dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent {
  isadmin: any;
  dashboard = [];
  items = [
    { name: "Group", link: "Group Link", href: "/group", i: "fa fa-users" },
    { name: "Technicians", link: "Technician List Link", href: "/tech", i: " fa fa-user" },
    { name: "Managers", link: "Manager List Link", href: "/manager", i: "fa fa-user" },
    { name: "Equipment Type", link: "Equipment Type", href: "/type", i: "fa fa-wrench" },
    { name: "Brands", link: "Brands", href: "/brand", i: "fa fa-pencil" },
    { name: "Customer Equipment List", link: "Customer Equipment Link", href: "/equipment", i: "fa fa-list" },
    { name: "Customer List", link: "Customer List Link", href: "/customer", i: "fa fa-list" },
    { name: "Schedule", link: "visitlist Link", href: "/visitlist", i: "fa fa-calendar" },
    { name: "Purchased Tags", link: "Purchased Tags link", href: "/purchasedtag", i: "fa fa-tags" },
    { name: "Buy Blue Tag", link: "Bug Blue Tag Link", href: "/buytag", i: "fa fa-tag" },
    { name: "Company Inventory", link: "Company Inventory", href: "/inventory", i: "fa fa-wrench" },
    { name: "Admin", link: "Admin", href: "/admin", i: "fa fa-user" },

  ]

  adminitems = [
    { name: "Group", link: "Group Link", href: "/group", i: "fa fa-users" },
    { name: "Technicians", link: "Technician List Link", href: "/tech", i: " fa fa-user" },
    { name: "Schedule", link: "visitlist Link", href: "/visitlist", i: "fa fa-calendar" },
    { name: "Invoices", link: "invoice Link", href: "/pastinvoice", i: "fa fa-calendar" },
  ]

  hovered: boolean;

  constructor(private dragulaService: DragulaService, private user: UserService) {
    this.isadmin = this.user.getUserInfo('type')
    if (this.user.getUserInfo('email') == 'officeadmin@gmail.com') {
      this.dashboard = this.adminitems;

    } else {
      this.dashboard = this.items;
    }

    this.dragulaService.drop.subscribe(value => {

    });
    // dragulaService.setOptions('second-bag', {
    //   moves: function (el, container, handle) {
    //     return handle.className === 'card-header drag';
    //   }
    // });

    //     dragulaService.drag.subscribe((value) => {
    //       this.onDrag(value.slice(1));
    //     });
    //     dragulaService.drop.subscribe((value) => {
    //       this.onDrop(value.slice(1));
    //     });
    //     dragulaService.over.subscribe((value) => {
    //       this.onOver(value.slice(1));
    //     });
    //     dragulaService.out.subscribe((value) => {
    //       this.onOut(value.slice(1));
    //     });

    //     dragulaService.setOptions('-bag', {
    //       moves: function (el, container, handle) {
    //         return handle.className === 'card-header drag';
    //       }
    //     });
    //   }


    // // When the directive is unbound from the container.


    //   private hasClass(el: any, name: string) {
    //     return new RegExp('(?:^|\\s+)' + name + '(?:\\s+|$)').test(el.className);
    //   }

    //   private addClass(el: any, name: string) {
    //     if (!this.hasClass(el, name)) {
    //       el.className = el.className ? [el.className, name].join(' ') : name;
    //     }
    //   }

    //   private removeClass(el: any, name: string) {
    //     if (this.hasClass(el, name)) {
    //       el.className = el.className.replace(new RegExp('(?:^|\\s+)' + name + '(?:\\s+|$)', 'g'), '');
    //     }
    //   }

    //   private onDrag(args) {
    //     const [e, el] = args;
    //     this.removeClass(e, 'ex-moved');
    //   }

    //   private onDrop(args) {
    //     const [e, el] = args;
    //     this.addClass(e, 'ex-moved');
    //   }

    //   private onOver(args) {
    //     const [e, el, container] = args;
    //     this.addClass(el, 'ex-over');
    //   }

    //   private onOut(args) {
    //     const [e, el, container] = args;
    //     this.removeClass(el, 'ex-over');
    //   }
  }
  navigate(url) {
    window.location.href = url;
  }
}
