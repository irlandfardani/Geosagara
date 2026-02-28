import React, { useState } from 'react';
import { FileText, Table, Download, Share2, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { TidePoint } from '../data/tideData';
import { format } from 'date-fns';

interface ExportButtonsProps {
  data: TidePoint[];
  coordinates: { lat: number; lng: number };
  currentRange: { start: Date; end: Date };
}

export function ExportButtons({ data, coordinates, currentRange }: ExportButtonsProps) {
  const [isExporting, setIsExporting] = useState(false);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data.map(p => ({
      Date: format(new Date(p.date), 'yyyy-MM-dd HH:mm:ss'),
      'Height (m)': p.height
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Tide Data');
    XLSX.writeFile(wb, `Tide_Data_${format(new Date(), 'yyyyMMdd_HHmm')}.xlsx`);
  };

  const exportToPDF = async () => {
    setIsExporting(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      
      // Header
      doc.setFontSize(20);
      doc.setTextColor(15, 23, 42);
      doc.text('Geo Sagara Tide Gauge Data Report', 20, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text(`PT. Amman Mineral Nusa Tenggara (AMNT)`, 20, 28);
      doc.text(`Coordinates: ${coordinates.lat.toFixed(6)}, ${coordinates.lng.toFixed(6)}`, 20, 33);
      doc.text(`Report Date: ${format(new Date(), 'dd MMM yyyy, HH:mm')}`, 20, 38);
      doc.text(`Data Range: ${format(currentRange.start, 'dd MMM yyyy')} - ${format(currentRange.end, 'dd MMM yyyy')}`, 20, 43);

      // Summary
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text('Summary Statistics', 20, 55);
      doc.setFontSize(9);
      doc.text(`Total Records: ${data.length}`, 20, 62);
      doc.text(`Maximum Height: ${Math.max(...data.map(p => p.height)).toFixed(3)} m`, 20, 67);
      doc.text(`Minimum Height: ${Math.min(...data.map(p => p.height)).toFixed(3)} m`, 20, 72);

      // Tabular Data
      const tableData = data.map(p => [
        format(new Date(p.date), 'dd MMM yyyy, HH:mm:ss'),
        `${p.height.toFixed(3)} m`
      ]);

      autoTable(doc, {
        startY: 80,
        head: [['Timestamp', 'Tide Height (m)']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235], fontSize: 10 },
        bodyStyles: { fontSize: 9 },
        margin: { left: 20, right: 20 },
        didDrawPage: (data) => {
          // Footer
          doc.setFontSize(8);
          doc.text(
            `Page ${doc.getNumberOfPages()}`,
            doc.internal.pageSize.width / 2,
            doc.internal.pageSize.height - 10,
            { align: 'center' }
          );
        }
      });

      doc.save(`Tide_Data_Report_${format(new Date(), 'yyyyMMdd_HHmm')}.pdf`);
    } catch (error) {
      console.error('PDF Export failed', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
        <Download size={18} className="text-blue-500" />
        Export Data
      </h3>
      
      <div className="space-y-3">
        <button 
          onClick={exportToPDF}
          disabled={isExporting}
          className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-all group disabled:opacity-50"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
              {isExporting ? <Loader2 size={20} className="animate-spin" /> : <FileText size={20} />}
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800">
                {isExporting ? 'Generating PDF...' : 'Export PDF (Table)'}
              </p>
              <p className="text-[10px] text-slate-500">Full data in tabular format</p>
            </div>
          </div>
          {!isExporting && <Download size={16} className="text-slate-400 group-hover:text-slate-600" />}
        </button>

        <button 
          onClick={exportToExcel}
          className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Table size={20} />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800">Export Excel</p>
              <p className="text-[10px] text-slate-500">Raw data in .xlsx format</p>
            </div>
          </div>
          <Download size={16} className="text-slate-400 group-hover:text-slate-600" />
        </button>

        <button className="w-full flex items-center justify-center gap-2 p-3 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
          <Share2 size={16} />
          Share Data
        </button>
      </div>
    </div>
  );
}
