import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Bill } from '../../../../services/bills';

@Component({
  selector: 'app-bills-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bills-form.html',
  styleUrl: './bills-form.css',
})
export class BillsForm {

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  form: FormGroup;

  categories = [
    { label: 'Food', value: 0 },
    { label: 'Transportation', value: 1 },
    { label: 'Entertainment', value: 2 },
    { label: 'Utilities', value: 3 },
    { label: 'Healthcare', value: 4 },
    { label: 'Other', value: 5 }
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      description: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(1)]],
      date: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  @Input() set bill(value: Bill | null) {
    if (value) {
      this.form.patchValue({
        description: value.description,
        amount: value.amount,
        date: this.formatDateForInput(value.date),
        category: value.category
      });
    } else {
      this.form.reset({
        description: '',
        amount: 0,
        date: '',
        category: ''
      });
    }
  }

  formatDateForInput(date: string): string {
    const d = new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  onClose() {
    this.close.emit();
  }

  onSave() {
    this.form.markAllAsTouched();

    if (this.form.invalid) return;

    const value = this.form.value;

    const newBill = {
      description: value.description,
      amount: value.amount,
      date: value.date,
      category: Number(value.category)
    };

    console.log('Formulario enviando:', newBill);
    this.save.emit(newBill);
  }
}