import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ConformationService } from '../../services/conformation.service';

export interface TableColumn {
  key: string;
  title: string;
}

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() loading = false;
  @Input() showActions = true;
  @Output() edit = new EventEmitter<any>();
  @Output() remove = new EventEmitter<any>();

  constructor(private confirm: ConformationService) {}

  onDelete(row: any): void {
    this.confirm.deleteConfirm(() => this.remove.emit(row));
  }
}
