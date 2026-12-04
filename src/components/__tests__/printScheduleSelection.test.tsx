// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PrintScheduleModal } from '../PrintScheduleModal';
import { loadPdfLibraries } from '../../utils/loadPdfLibraries';
import { showPrintBlob } from '../../utils/printWindow';
import type { Reservation } from '../../types';

vi.mock('../../utils/loadPdfLibraries', () => ({ loadPdfLibraries: vi.fn() }));
vi.mock('../../utils/printWindow', () => ({ showPrintBlob: vi.fn() }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.clearAllMocks(); });

const booking = (id: string, extra: Partial<Reservation> = {}): Reservation => ({
  id, fecha: '2026-12-04', horaInicio: '09:00', horaFin: '10:00', espacio: 'SALA 2',
  responsable: 'Ana', tipoActividad: 'Taller', descripcion: id, actividadRecurrente: 'No', ...extra
});
const base = { isOpen: true, onClose: () => {}, initialDate: '2026-12-04' };
const checkbox = (name: string) => screen.getByRole('checkbox', { name: new RegExp(`^Incluir ${name},`) }) as HTMLInputElement;
const preview = () => document.querySelector('#printable-schedule-report')!.textContent!;
const readBlob = (blob: Blob) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result));
  reader.onerror = reject;
  reader.readAsText(blob);
});

describe('Daily plan selection', () => {
  it('respects filtered input, excludes from both report sections and restores individually', () => {
    const keep = booking('KEEP');
    const omit = booking('OMIT', { importante: 'Sí' });
    const reservations = [keep, omit, booking('FILTERED_OUT')];
    render(<PrintScheduleModal {...base} reservations={reservations} filteredReservations={[keep, omit]} filterDescription="Espacio: SALA 2" />);
    expect(screen.queryByRole('checkbox', { name: /^Incluir FILTERED_OUT/ })).toBeNull();
    expect(screen.getByText('Filtros: Espacio: SALA 2')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain('2 de 2 incluidas');
    fireEvent.click(checkbox('OMIT'));
    expect(preview()).not.toContain('OMIT');
    expect(preview()).toContain('KEEP');
    expect(preview()).not.toContain('Reservas incluidas');
    expect(reservations).toHaveLength(3);
    expect(omit.importante).toBe('Sí');
    fireEvent.click(checkbox('OMIT'));
    expect(preview()).toContain('OMIT');
  });

  it('handles bulk selection, empty filters and empty output without loading PDF libraries', () => {
    const view = render(<PrintScheduleModal {...base} reservations={[booking('A'), booking('B')]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Desmarcar todas' }));
    expect(screen.getByRole('status').textContent).toContain('0 de 2 incluidas');
    for (const name of ['Descargar PDF', 'Imprimir', 'Imprimir Planilla', 'Guardar HTML', 'Abrir en Pestaña']) {
      for (const button of screen.getAllByRole('button', { name })) {
        expect((button as HTMLButtonElement).disabled).toBe(true);
        fireEvent.click(button);
      }
    }
    expect(loadPdfLibraries).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Seleccionar todas' }));
    expect(checkbox('A').checked).toBe(true);
    expect(checkbox('B').checked).toBe(true);
    view.rerender(<PrintScheduleModal {...base} reservations={[booking('A')]} filteredReservations={[]} />);
    expect(screen.getByRole('status').textContent).toContain('0 de 0 incluidas');
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('preserves exclusions across dates, importance toggles and live updates, then resets on reopening', () => {
    const reservations = [booking('TODAY'), booking('UPCOMING', { fecha: '2026-12-05', importante: 'Sí' })];
    const view = render(<PrintScheduleModal {...base} reservations={reservations} />);
    fireEvent.click(checkbox('UPCOMING'));
    fireEvent.click(screen.getByRole('checkbox', { name: /Destacar importantes/ }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Destacar importantes/ }));
    expect(checkbox('UPCOMING').checked).toBe(false);
    fireEvent.click(screen.getByTitle('Día siguiente'));
    expect(checkbox('UPCOMING').checked).toBe(false);
    fireEvent.click(screen.getByTitle('Día anterior'));
    view.rerender(<PrintScheduleModal {...base} reservations={[...reservations, booking('NEW')]} />);
    expect(checkbox('UPCOMING').checked).toBe(false);
    expect(checkbox('NEW').checked).toBe(true);
    view.rerender(<PrintScheduleModal {...base} isOpen={false} reservations={reservations} />);
    view.rerender(<PrintScheduleModal {...base} reservations={reservations} />);
    expect(checkbox('UPCOMING').checked).toBe(true);
  });

  it('distinguishes identical reservations by ID', () => {
    render(<PrintScheduleModal {...base} reservations={[booking('1', { descripcion: 'Same' }), booking('2', { descripcion: 'Same' })]} />);
    const boxes = screen.getAllByRole('checkbox', { name: /^Incluir Same/ }) as HTMLInputElement[];
    fireEvent.click(boxes[0]);
    expect(boxes[0].checked).toBe(false);
    expect(boxes[1].checked).toBe(true);
    expect(screen.getByRole('status').textContent).toContain('1 de 2 incluidas');
  });

  it('uses the same selected records for PDF download and printing', async () => {
    const doc = new jsPDF();
    const save = vi.spyOn(doc, 'save').mockReturnValue(doc);
    const tables = vi.fn(autoTable);
    vi.mocked(loadPdfLibraries).mockResolvedValue({ jsPDF: function () { return doc; } as unknown as typeof jsPDF, autoTable: tables });
    const popup = { closed: false, close: vi.fn() };
    vi.spyOn(window, 'open').mockReturnValue(popup as unknown as Window);
    render(<PrintScheduleModal {...base} reservations={[booking('KEEP'), booking('OMIT', { importante: 'Sí' })]} />);
    fireEvent.click(checkbox('OMIT'));
    fireEvent.click(screen.getAllByRole('button', { name: 'Descargar PDF' })[0]);
    await waitFor(() => expect(save).toHaveBeenCalledOnce());
    expect(JSON.stringify(tables.mock.calls.map(call => call[1].body))).toContain('KEEP');
    expect(JSON.stringify(tables.mock.calls.map(call => call[1].body))).not.toContain('OMIT');
    tables.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Imprimir' }));
    await waitFor(() => expect(showPrintBlob).toHaveBeenCalledOnce());
    expect(JSON.stringify(tables.mock.calls.map(call => call[1].body))).toContain('KEEP');
    expect(JSON.stringify(tables.mock.calls.map(call => call[1].body))).not.toContain('OMIT');
  });

  it('exports standalone HTML with selected records and no selection controls', async () => {
    vi.spyOn(window, 'open').mockReturnValue({} as Window);
    const view = render(<PrintScheduleModal {...base} reservations={[booking('KEEP'), booking('OMIT')]} />);
    fireEvent.click(checkbox('OMIT'));
    fireEvent.click(screen.getByRole('button', { name: 'Abrir en Pestaña' }));
    const html = await readBlob(vi.mocked(showPrintBlob).mock.calls[0][1]);
    expect(html).toContain('KEEP');
    expect(html).not.toContain('OMIT');
    expect(html).not.toContain('Reservas incluidas');
    expect(view.container.querySelector('#printable-schedule-report input')).toBeNull();
  });
});
