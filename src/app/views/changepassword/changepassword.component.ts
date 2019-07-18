import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Http } from '@angular/http';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import * as AWS from 'aws-sdk/global';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import * as S3 from 'aws-sdk/clients/s3';
@Component({
  selector: 'app-change-password',
  templateUrl: './changepassword.component.html',
  styleUrls: ['./changepassword.component.scss']
})
export class ChangePasswordComponent implements OnInit {
  @ViewChild('confirmDlg') confirmDlg: ModalComponent;
  public passwordC = '';
  public password = '';
  public confirmPassword = '';
    public err = "";
    public company :any;

    public config : ToasterConfig = new ToasterConfig({
      positionClass: 'toast-bottom-right'
  });
  constructor(   
    public colors: ColorsService,
    public http: Http,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService) 
    { 
      this.password = userInfo.getUserInfo('password');
      // this.passwordC = userInfo.getUserInfo('password');
      // this.confirmPassword=userInfo.getUserInfo('password');
    }

  ngOnInit() {
  
   
}
  onUpdatePassword() {
    this.err = '';

    if(this.password == this.passwordC) {
        this.err = 'Confirm password failed!';
        return;
    }
    if(this.passwordC!=this.confirmPassword)
    {
      this.err='NewPassword and Confirm password not match'
    }

    var strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
    let check = strongRegex.test(this.password);
      if(!check) {
          this.err = 'Password must contains at least one uppercase, lowercase, number and special character, must be at least eight (8) characters.';
          return;
      }

      else {
          this.updatePassword();
      }
    }
  updatePassword() {
    let params = {
        UserId: this.userInfo.getUserInfo('id'),
        Token: this.userInfo.getUserInfo('token'),
        Password: this.passwordC,
        Confirm_Password:this.passwordC,
    };
    console.log("UPDATE PARAM", params);

    let url = EnvVariables.SERVER_ADDR + EnvVariables.CHANGE_PASSWORD;
    this.http.post(url, params).subscribe(response => {
        let result = response.json();
        console.log(result);
        if(result.Success == true) {
          this.userInfo.updateUserInfo('password', this.passwordC);
            this.toast("Password Changed Successfully !", "success");
            this.confirmDlg.close();

            let url1=EnvVariables.SERVER_ADDR+EnvVariables.CHANGE_PASSWORD_MAIL;
            this.http.post(url1,params).subscribe(data=>{
              let result1=data.json();
              console.log("Mail Check",result1);
              if(result1.Success==true)
              {
                this.toast("Mail Sent to you !", "success");   
              }
            })

        } else {
            this.toast("Failed to Update Password!", "failed");
        }
    }, error => {
        this.toast("Error on http request!", "failed");
    });
  }
  public toast(text, type) {
    var toast: Toast = {
        type: type,
        title: text,
        showCloseButton: true
    };
    
    this.mdToast.pop(toast);
  }
}

