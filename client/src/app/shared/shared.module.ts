import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { DataTableComponent } from './components/data-table/data-table.component';
import { NgZorroSharedModule } from './modules/ng-zorro-shared.module';

@NgModule({
  declarations: [DataTableComponent],
  imports: [CommonModule, ReactiveFormsModule, NgZorroSharedModule],
  exports: [CommonModule, ReactiveFormsModule, NgZorroSharedModule, DataTableComponent]
})
export class SharedModule {}
