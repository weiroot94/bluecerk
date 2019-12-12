import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-custom-work-report',
  templateUrl: './custom-work-report.component.html',
  styleUrls: ['./custom-work-report.component.scss']
})
export class CustomWorkReportComponent implements OnInit {
orders =[
  {No:'#90-98792'},
  {No:'#90-98792'}, 
   {No:'#90-98792'}
]
  constructor(private router: Router,) { }

  ngOnInit() {
  }

  goToReport(item){
    this.router.navigate(['/main/viewreport'])
  }

}
