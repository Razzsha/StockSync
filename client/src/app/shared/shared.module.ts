import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzTableModule } from 'ng-zorro-antd/table';
import { DataTableComponent } from './components/data-table/data-table.component';

const modules = [
  CommonModule, ReactiveFormsModule, NzButtonModule, NzCardModule, NzFormModule,
  NzIconModule, NzInputModule, NzLayoutModule, NzMenuModule, NzMessageModule,
  NzPopconfirmModule, NzTableModule
];

@NgModule({
  declarations: [DataTableComponent],
  imports: modules,
  exports: [...modules, DataTableComponent]
})
export class SharedModule {}
