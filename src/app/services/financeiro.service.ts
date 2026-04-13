import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Despesa {
  id: string;
  categoria: string;
  valor: number;
  data: Date;
  descricao?: string;
}

export interface Guinchada {
  id: string;
  valor: number;
  data: Date;
  descricao?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FinanceiroService {

  // Dados Mockados para espalhar no ano
  private despesas = new BehaviorSubject<Despesa[]>([
    { id: '1', categoria: 'Combustível', valor: 3500, data: new Date(2026, 0, 15) },
    { id: '2', categoria: 'Manutenção', valor: 2000, data: new Date(2026, 1, 10) },
    { id: '3', categoria: 'Impostos', valor: 1500, data: new Date(2026, 2, 5) },
    { id: '4', categoria: 'Combustível', valor: 2500, data: new Date(2026, 2, 25) },
    { id: '5', categoria: 'Combustível', valor: 3800, data: new Date(2026, 3, 10) } // Abril atual
  ]);

  private guinchadas = new BehaviorSubject<Guinchada[]>([
    { id: '1', valor: 6500, data: new Date(2026, 0, 10) },
    { id: '2', valor: 5900, data: new Date(2026, 1, 12) },
    { id: '3', valor: 4000, data: new Date(2026, 2, 10) },
    { id: '4', valor: 4100, data: new Date(2026, 2, 20) },
    { id: '5', valor: 5600, data: new Date(2026, 3, 5) }, // Abril atual
    { id: '6', valor: 5500, data: new Date(2026, 3, 11) }
  ]);

  despesas$ = this.despesas.asObservable();
  guinchadas$ = this.guinchadas.asObservable();

  constructor() { }

  addDespesa(d: Partial<Despesa>) {
    const atual = this.despesas.getValue();
    const nova: Despesa = {
      id: Math.random().toString(36).substring(2),
      categoria: d.categoria || 'Outros',
      valor: d.valor || 0,
      data: d.data || new Date(),
      descricao: d.descricao
    };
    this.despesas.next([nova, ...atual]); // coloca no começo da lista pra histórico
  }

  addGuinchada(g: Partial<Guinchada>) {
    const atual = this.guinchadas.getValue();
    const nova: Guinchada = {
      id: Math.random().toString(36).substring(2),
      valor: g.valor || 0,
      data: g.data || new Date(),
      descricao: g.descricao
    };
    this.guinchadas.next([nova, ...atual]); // coloca no começo
  }

  deleteDespesa(id: string) {
    const atual = this.despesas.getValue();
    const atualizado = atual.filter(d => d.id !== id);
    this.despesas.next(atualizado);
  }

  deleteGuinchada(id: string) {
    const atual = this.guinchadas.getValue();
    const atualizado = atual.filter(g => g.id !== id);
    this.guinchadas.next(atualizado);
  }

  getResumo() {
    const dTot = this.despesas.getValue().reduce((acc, crr) => acc + crr.valor, 0);
    const rTot = this.guinchadas.getValue().reduce((acc, crr) => acc + crr.valor, 0);
    return {
      despesasTotais: dTot,
      receitaTotal: rTot,
      lucroLiquido: rTot - dTot
    };
  }
}
