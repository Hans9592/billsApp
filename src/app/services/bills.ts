import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Bill {
  id: number;
  description: string;
  amount: number;
  date: string;
  category: number;
}

@Injectable({
  providedIn: 'root',
})
export class BillsService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/expenses';

  bills = signal<Bill[]>([]);

  loadBills() {
    this.http.get<Bill[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.bills.set(data);
        console.log('Gastos cargados desde la API:', data);
      },
      error: (error) => {
        console.error('Error al cargar gastos:', error);
      }
    });
  }

  addBill(newBill: Bill) {
    this.http.post(`${this.apiUrl}/add`, newBill).subscribe({
      next: () => {
        this.loadBills();
        console.log('Gasto creado en la API:', newBill);
      },
      error: (error) => {
        console.error('Error al crear gasto:', error);
      }
    });
  }

  updateBill(index: number, updatedBill: Bill) {
    const currentBills = this.bills();
    const billToUpdate = currentBills[index];

    if (!billToUpdate) {
      console.error('No se encontró el gasto a actualizar en el índice:', index);
      return;
    }

    this.http.put(`${this.apiUrl}/update/${billToUpdate.id}`, updatedBill).subscribe({
      next: () => {
        this.loadBills();
        console.log('Gasto actualizado en la API:', updatedBill);
      },
      error: (error) => {
        console.error('Error al actualizar gasto:', error);
      }
    });
  }

  removeBill(index: number) {
    const currentBills = this.bills();
    const billToDelete = currentBills[index];

    if (!billToDelete) {
      console.error('No se encontró el gasto a eliminar en el índice:', index);
      return;
    }

    this.http.delete(`${this.apiUrl}/delete/${billToDelete.id}`).subscribe({
      next: () => {
        this.loadBills();
        console.log('Gasto eliminado en la API:', billToDelete);
      },
      error: (error) => {
        console.error('Error al eliminar gasto:', error);
      }
    });
  }
}