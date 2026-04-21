import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, DecimalPipe, DatePipe } from '@angular/common';
import { Bill } from '../../../../services/bills';

@Component({
  selector: 'app-bills-list',
  imports: [NgFor, DecimalPipe, DatePipe],
  templateUrl: './bills-list.html',
  styleUrl: './bills-list.css',
})
export class BillsList {

  @Input() bills: Bill[] = [];

  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<number>();

  onDelete(index: number) {
    this.delete.emit(index);
  }

  onEdit(index: number) {
    this.edit.emit(index);
  }

  getCategoryLabel(category: number | string): string {
    const categories: Record<number, string> = {
      0: 'Food',
      1: 'Transportation',
      2: 'Entertainment',
      3: 'Utilities',
      4: 'Healthcare',
      5: 'Other'
    };

    if (typeof category === 'string') {
      return category;
    }

    return categories[category] ?? 'Other';
  }
}