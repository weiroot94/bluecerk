import { Component, ViewEncapsulation } from '@angular/core';
import { DragulaService } from 'ng2-dragula';
import { Router } from '@angular/router';
import dragula from 'dragula';
@Component({
  templateUrl: 'dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent{

  items=[
    {name :"Group",link:"Group Link",href: "/group" ,i:"fa fa-users"},
  {name :"Technicians",link:"Technician List Link",href: "/tech", i:" fa fa-user"} ,
  {name :"Managers",link:"Manager List Link",href:"/manager",i:"fa fa-user"} ,
  {name :"Equipment Type",link:"Equipment Type",href:"/type",i:"fa fa-wrench"} ,
  {name :"Brands",link:"Brands",href:"/brand",i:"fa fa-pencil"} ,
  {name :"Customer Equipment List",link:"Customer Equipment Link",href:"/equipment",i:"fa fa-list"} ,
  {name :"Customer List",link:"Customer List Link",href:"/customer",i:"fa fa-list"},
  {name :"Schedule",link:"visitlist Link",href:"/visitlist",i:"fa fa-calendar"},
  {name :"Purchased Tags",link:"Purchased Tags link",href:"/purchasedtag",i:"fa fa-tags"} ,
  {name :"Buy Blue Tag",link:"Bug Blue Tag Link",href:"/buytag",i:"fa fa-tag"} ,   
  {name :"Company Inventory",link:"Company Inventory",href:"/inventory",i:"fa fa-wrench"}, 
  {name :"Admin",link:"Admin",href:"/admin",i:"fa fa-user"}, 

]
hovered: boolean;

  constructor(private dragulaService: DragulaService) {
  
   
  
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
navigate(url){
  window.location.href=url;
 }

  // dropped: EventEmitter<CdkDragDrop<T, any>> = 
  //   new EventEmitter<CdkDragDrop<T, any>>();

  // items:any[]=[{name :"Group",link:"Group Link",href: "/group"},
  //               {name :"Technician List",link:"Technician List Link",href: "/tech"} ,
  //               {name :"Manager List",link:"Manager List Link",href:"/manager"} ,
  //               {name :"Equipment Type",link:"Equipment Type",href:"/type"} ,
  //               {name :"Customer Equipment List",link:"Customer Equipment Lnk",href:"/equipment"} ,
  //               {name :"Customer List",link:"Customer List Link",href:"/user"},
  //               {name :"Purchased Tags",link:"Purchased Tags link",href:"/user"} ,
  //               {name :"Bug Blue Tag",link:"Bug Blue Tag Link",href:"/buytag"} ,
  //             ]

// itemcol:any[]=[{name :"Equipment Type",link:"Equipment Type",href:"/type"} ,
//                 {name :"Customer Equipment List",link:"Customer Equipment Lnk",href:"/equipment"} ,
//                 {name :"Customer List",link:"Customer List Link",href:"/user"}
//               ]

// itemcol1:any[]=[ {name :"Purchased Tags",link:"Purchased Tags link",href:"/user"} ,
//                 {name :"Bug Blue Tag",link:"Bug Blue Tag Link",href:"/buytag"} ,
              // ]
  // ngOnInit(): void { }
  // dropped(event: CdkDragDrop<string[]>) {
  //   moveItemInArray(
  //      this.items, 
  //      event.previousIndex, 
  //      event.currentIndex
  //     );
  //   }

  // dropped(event: CdkDragDrop<string[]>) {
  //   if (event.previousContainer === event.container) {
  //    moveItemInArray(
  //      event.container.data, 
  //       event.previousIndex, 
  //       event.currentIndex
  //    );
  //   } else {
  //     transferArrayItem(
  //      event.previousContainer.data,
  //      event.container.data,
  //      event.previousIndex,
  //      event.currentIndex
  //    );
  //  }
  // }
}
