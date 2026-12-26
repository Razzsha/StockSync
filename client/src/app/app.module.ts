import { registerLocaleData } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import en from '@angular/common/locales/en';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {
  UserOutline,
  LockOutline,
  EyeOutline,
  EyeInvisibleOutline,
  RocketOutline,
  CheckOutline,
  HomeOutline,
  MenuFoldOutline,
  MenuUnfoldOutline,
  SearchOutline,
  LogoutOutline,
  InboxOutline,
  TeamOutline,
  UsergroupAddOutline,
  IdcardOutline,
  SettingOutline,
  BankOutline,
  DatabaseOutline,
  ContactsOutline,
  ShopOutline,
  AppstoreOutline,
  FolderOutline,
  FolderOpenOutline,
  ClusterOutline,
  PartitionOutline,
  TagsOutline,
  FileAddOutline,
  ShoppingCartOutline,
  FileTextOutline,
  SwapOutline,
  ReconciliationOutline,
  ToolOutline
} from '@ant-design/icons-angular/icons';
import { NZ_I18N, en_US } from 'ng-zorro-antd/i18n';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzNotificationModule } from 'ng-zorro-antd/notification';
import { LayoutModule } from './layout/layout.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

registerLocaleData(en);

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NzIconModule.forRoot([
      UserOutline, LockOutline, EyeOutline, EyeInvisibleOutline, RocketOutline, CheckOutline, HomeOutline, MenuFoldOutline, MenuUnfoldOutline, SearchOutline, LogoutOutline, InboxOutline, TeamOutline, UsergroupAddOutline, IdcardOutline, SettingOutline, BankOutline, DatabaseOutline, ContactsOutline, ShopOutline, AppstoreOutline, FolderOutline, FolderOpenOutline, ClusterOutline, PartitionOutline, TagsOutline, FileAddOutline, ShoppingCartOutline, FileTextOutline, SwapOutline, ReconciliationOutline, ToolOutline
    ]),
    NzDrawerModule,
    NzModalModule,
    NzNotificationModule,
    LayoutModule,
    AppRoutingModule
  ],
  providers: [
    { provide: NZ_I18N, useValue: en_US },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
