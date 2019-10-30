import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { StorageService } from '../../shared/storage/storage.service';
@Component({
  selector: 'app-billing-method',
  templateUrl: './billing-method.component.html',
  styleUrls: ['./billing-method.component.scss']
})
export class BillingMethodComponent implements OnInit {
  @ViewChild('cardDlg') cardDlg: ModalComponent;
  @ViewChild('viewCard') viewCard: ModalComponent;

  address: any;
  bsValue: any;
  cvv: any;
  city; any;
  state: any;
  zipcode: any;
  cardInfo: any = {};
  list: any = [];
  cardname: any;
  cardnumber: any;
  Viewname: any;
  Viewcardnumber: any;
  Viewbsvalue: any;
  Viewaddress: any;
  ViewCity: any;
  ViewState: any;
  ViewZipcode: any;
  Viewcvv: any;
  ViewCard: any;
  lastDigit: any;
  card: any;

  items = [
    { 'id': 1, 'name': 'Visa' },
    { 'id': 2, 'name': 'Mastercard' },
    { 'id': 3, 'name': 'Discover' },
    { 'id': 4, 'name': ' American Express' },
  ];
  public cardList: Array<any> = [];
  public mm : any ;
  months = [
        { val: '01' , name: 'Jan' },
        { val: '02'  ,name: 'Feb' },
        { val: '03' , name: 'Mar' },
        { val: '04' , name: 'Apr' },
        { val: '05' , name: 'May' },
        { val: '06' , name: 'Jun' },
        { val: '07' , name: 'Jul' },
        { val: '08'  ,name: 'Aug' },
        { val: '09'  ,name: 'Sep' },
        { val: '10'  ,name: 'Oct' },
        { val: '11'  ,name: 'Nov' },
        { val: '12'  ,name: 'Dec' }
    ];
    

  public years: number[] =[];
  public yy : number;

  constructor(private storage: StorageService, ) {
    
  }

  ngOnInit() {
    this.getMonth();
    this.getYear();
  }
  getMonth(){
    var today = new Date();
    this.mm = today.getMonth()+1;     
    if(this.mm<10) {
    this.mm='0'+this.mm
  }
  }
  getYear(){
    var today = new Date();
    this.yy = today.getFullYear();        
    for(var i = this.yy ; i <= this.yy + 100; i++){
    this.years.push(i);}
}


  onCreateCard() {
    this.cardDlg.open();
    this.cardInfo.cardname = "";
    this.cardInfo.cardnumber = "";
    this.cardInfo.address = "";
    this.cardInfo.bsValue = "";
    this.cardInfo.cvv = "";
    this.cardInfo.city = "";
    this.cardInfo.state = "";
    this.cardInfo.zipcode = "";
    this.cardInfo.card = "";

  }
  onConfirmCard() {
    this.cardDlg.close();
    this.list = {
      cardname: this.cardInfo.cardname, cardnumber: this.cardInfo.cardnumber, address: this.cardInfo.address, cvv: this.cardInfo.cvv, bsvalue: this.cardInfo.bsValue,
      city: this.cardInfo.city, state: this.cardInfo.state, zipcode: this.cardInfo.zipcode, card: this.cardInfo.card
    };
    this.cardList.push(this.list);
    this.storage.setValue("cardlist---", this.cardList)
    var number = this.cardInfo.cardnumber.toString();
    this.lastDigit = number.slice(0, 12).replace(/\d/g, 'x') + number.slice(-4);
  }
  onCancelCard() {
    this.cardDlg.close();
  }
  viewcard(item) {
    this.viewCard.open();
    this.Viewname = item.cardname;
    this.Viewcardnumber = item.cardnumber;
    this.Viewbsvalue = item.bsvalue;
    this.Viewaddress = item.address;
    this.Viewcvv = item.cvv;
    this.ViewCity = item.city;
    this.ViewState = item.state;
    this.ViewZipcode = item.zipcode;
    this.ViewCard = item.card;
    var number = this.Viewcardnumber.toString();
    this.lastDigit = number.slice(0, 12).replace(/\d/g, 'x') + number.slice(-4);
  }
  onConfirmviewCard() {
    this.viewCard.close();
  }
  onCancelviewCard() {
    this.viewCard.close();
  }
  onDelete(item) {
    this.cardList.pop();
  }
  // formatDate(date) {
  //   var today = new Date(date);
  //   var mm = today.getMonth() + 1;
  //   var yyyy = today.getFullYear() + 10;
  //   if (mm < 10)
  //       mm = 0 + mm
  //   return mm + '/' + yyyy
  // }
}
