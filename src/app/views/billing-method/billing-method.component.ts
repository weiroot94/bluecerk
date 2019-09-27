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
    { 'id': 3, 'name': 'Rupee' },
    { 'id': 4, 'name': 'SBI' },
  ];
  public cardList: Array<any> = [];
  constructor(private storage: StorageService, ) {
  }

  ngOnInit() {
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
}
