import React from 'react';
import { RelevamientoVehiculo } from '../types';
import { formatearDominioVisual, tieneLas3Fotos } from '../lib/supabase';
import { Printer, ArrowLeft } from 'lucide-react';

interface Props {
  registros: RelevamientoVehiculo[];
  onClose: () => void;
}

export const PrintableResumenTable: React.FC<Props> = ({ registros, onClose }) => {
  // Ordenar por idForm ascendente (FSMU-1000, FSMU-1001, ...)
  const ordenados = [...registros].sort((a, b) => {
    const numA = parseInt((a.numero_correlativo || '').replace(/\D/g, ''), 10) || 0;
    const numB = parseInt((b.numero_correlativo || '').replace(/\D/g, ''), 10) || 0;
    return numA - numB;
  });

  const handlePrint = () => {
    window.print();
  };

  const fechaImpresion = new Date().toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <div className="w-full">
      {/* Barra superior de acciones (no se imprime) */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al Relevamiento
          </button>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Padrón General de Vehículos Relevados ({ordenados.length} registros)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tabla resumen enumerada lista para imprimir en A4 o exportar como PDF.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#1B365D] hover:bg-[#142847] text-white shadow-sm transition cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Imprimir / Guardar PDF del Listado General
        </button>
      </div>

      {/* Documento Imprimible A4 */}
      <div
        className="print-sheet mx-auto bg-white text-black border border-slate-300 shadow-xl max-w-[210mm] p-6 sm:p-8"
        style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
      >
        {/* Encabezado Institucional */}
        <div className="bg-[#1B365D] text-white text-center py-2.5 px-4 mb-2">
          <h1 className="text-base sm:text-lg font-bold tracking-wide uppercase">
            MUNICIPALIDAD DE SAN MIGUEL DE TUCUMÁN
          </h1>
          <p className="text-xs sm:text-[13px] font-normal text-slate-100">
            Secretaría de Movilidad Urbana — Dirección de Tránsito
          </p>
        </div>

        {/* Subtítulo y Resumen */}
        <div className="flex flex-wrap items-center justify-between border-b-2 border-[#3B669B] pb-2 mb-3 text-xs">
          <div>
            <h2 className="text-sm font-bold text-[#1B365D] uppercase">
              NÓMINA GENERAL DE VEHÍCULOS SECUESTRADOS RELEVADOS
            </h2>
            <p className="text-[11px] italic text-slate-600">
              Corralón Municipal — Resumen general de inventario
            </p>
          </div>
          <div className="text-right text-[11px] text-slate-700">
            <div>
              <strong>Total Registros:</strong> {ordenados.length}
            </div>
            <div>
              <strong>Fecha de Emisión:</strong> {fechaImpresion}
            </div>
          </div>
        </div>

        {/* Tabla Enumerada */}
        <table className="w-full border-collapse border border-[#8EA9DB] text-[11px]">
          <thead>
            <tr className="bg-[#1B365D] text-white uppercase text-[10.5px]">
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-center w-10">
                N.º
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-left w-24">
                idForm
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-left w-24">
                Dominio
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-left">
                Tipo Vehículo
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-left">
                Marca / Modelo
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-center w-20">
                Estado
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-left w-28">
                N.º de Acta
              </th>
              <th className="py-1.5 px-2 border border-[#8EA9DB] text-center w-16">
                Fotos
              </th>
            </tr>
          </thead>
          <tbody>
            {ordenados.map((reg, index) => {
              const completo = tieneLas3Fotos(reg);
              const cantFotos =
                (reg.foto_frontal_url ? 1 : 0) +
                (reg.foto_lateral_url ? 1 : 0) +
                (reg.foto_posterior_url ? 1 : 0);

              return (
                <tr
                  key={reg.id}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-[#F3F6FB]'}
                >
                  <td className="py-1 px-2 border border-[#8EA9DB] text-center font-bold text-slate-700">
                    {index + 1}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB] font-mono font-bold text-[#1B365D]">
                    {reg.numero_correlativo}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB] font-mono font-bold uppercase">
                    {formatearDominioVisual(reg.dominio)}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB]">
                    {reg.tipo_vehiculo}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB] font-medium">
                    {reg.marca}{' '}
                    {reg.modelo && reg.modelo !== 'S/D' ? reg.modelo : ''}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB] text-center font-semibold">
                    {reg.estado_general}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB] font-mono text-[10.5px]">
                    {reg.numero_acta || 'S/D'}
                  </td>
                  <td className="py-1 px-2 border border-[#8EA9DB] text-center font-semibold">
                    {completo ? '3/3' : `${cantFotos}/3`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
