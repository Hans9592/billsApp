import { Component, inject } from '@angular/core';
import { BillsList } from './components/bills-list/bills-list';
import { BillsForm } from './components/bills-form/bills-form';
import { NgIf } from '@angular/common';
import { BillsService, Bill } from '../../services/bills';
import { CanComponentDeactivate } from '../../guards/can-deactivate.guard';

@Component({
  selector: 'app-bills',
  imports: [BillsList, BillsForm, NgIf],
  templateUrl: './bills.html',
  styleUrl: './bills.css',
})
export class Bills implements CanComponentDeactivate {

  private billsService = inject(BillsService);

  billToDeleteIndex: number | null = null;
  showConfirm: boolean = false;

  editingIndex: number | null = null;
  selectedBill: Bill | null = null;

  showForm: boolean = false;

  bills = this.billsService.bills;

  constructor() {
    this.billsService.loadBills();
  }

  canDeactivate(): boolean {
    // Si el formulario de edición/creación está abierto, preguntamos antes de salir
    return !this.showForm;
  }

  openForm() {
    this.showForm = true;
    this.editingIndex = null;
    this.selectedBill = null;
  }

  closeForm() {
    this.showForm = false;
    this.editingIndex = null;
    this.selectedBill = null;
  }

  saveBill(bill: Bill) {
    if (this.editingIndex !== null) {
      this.billsService.updateBill(this.editingIndex, bill);
      console.log('Gasto actualizado:', bill);
    } else {
      this.billsService.addBill(bill);
      console.log('Nuevo gasto agregado:', bill);
    }

    this.closeForm();
  }

  editBill(index: number) {
    this.editingIndex = index;
    this.selectedBill = { ...this.bills()[index] };
    this.showForm = true;
  }

  openConfirm(index: number) {
    this.billToDeleteIndex = index;
    this.showConfirm = true;
  }

  confirmDelete() {
    if (this.billToDeleteIndex !== null) {
      this.billsService.removeBill(this.billToDeleteIndex);
    }

    this.closeConfirm();
  }

  closeConfirm() {
    this.showConfirm = false;
    this.billToDeleteIndex = null;
  }
}