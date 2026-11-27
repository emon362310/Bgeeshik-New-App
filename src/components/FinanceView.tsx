import React, { useState } from 'react';
import { FinancialRecord } from '../types';
import { DollarSign, TrendingUp, TrendingDown, FileText, Download, Printer, Filter } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface FinanceViewProps {
  finances: FinancialRecord[];
}

export const FinanceView: React.FC<FinanceViewProps> = ({ finances }) => {
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const totalIncome = finances.filter(f => f.type === 'income').reduce((acc, f) => acc + f.amount, 0);
  const totalExpense = finances.filter(f => f.type === 'expense').reduce((acc, f) => acc + f.amount, 0);
  const surplus = totalIncome - totalExpense;

  const filteredFinances = finances.filter(f => {
    if (filterType === 'all') return true;
    return f.type === filterType;
  });

  const handleDownloadPdf = async () => {
    const input = document.getElementById('printable-voucher');
    if (!input) return;
    try {
      setIsGeneratingPdf(true);
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('Bagishik_Financial_Voucher_2026.pdf');
    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert('পিডিএফ তৈরিতে সমস্যা হয়েছে। অনুগ্রহ করে প্রিন্ট অপশন ব্যবহার করুন।');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            আর্থিক হিসাব ও অর্থনৈতিক সেকশন
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base max-w-xl">
            সংগঠনের সকল আয়, ব্যয় এবং উদ্বৃত্ত তহবিলের বিবরণ ও প্রাতিষ্ঠানিক ভাউচার।
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-white text-emerald-800 font-bold shadow-lg hover:bg-emerald-50 transition text-sm disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isGeneratingPdf ? 'তৈরি হচ্ছে...' : 'ডাউনলোড পিডিএফ'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold shadow-lg transition text-sm"
          >
            <Printer className="w-4 h-4" />
            <span>প্রিন্ট ভাউচার</span>
          </button>
        </div>
      </div>

      {/* Financial Summary Cards (Auto-created total income, expense, surplus) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-emerald-100 dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">মোট আয় (Total Income)</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              ৳ {totalIncome.toLocaleString('en-IN')}
            </h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-rose-100 dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-rose-100 dark:bg-rose-950/50 text-rose-600">
            <TrendingDown className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">মোট ব্যয় (Total Expense)</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              ৳ {totalExpense.toLocaleString('en-IN')}
            </h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-teal-100 dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-teal-100 dark:bg-teal-950/50 text-teal-600">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">মোট উদ্বৃত্ত (Surplus Balance)</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              ৳ {surplus.toLocaleString('en-IN')}
            </h3>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-slate-400 ml-2" />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">হিসাব ফিল্টার:</span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              filterType === 'all' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            সকল হিসাব ({finances.length})
          </button>
          <button
            onClick={() => setFilterType('income')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              filterType === 'income' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            আয় হিসাব
          </button>
          <button
            onClick={() => setFilterType('expense')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              filterType === 'expense' ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            ব্যয় হিসাব
          </button>
        </div>
      </div>

      {/* Printable Voucher & Report Container */}
      <div id="printable-voucher" className="bg-white text-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200">
        {/* Voucher Header with Logo & Org Details */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-emerald-600 pb-8 mb-8 gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              বা.উ.স
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-emerald-800">
                বাগীশিক উ.মা সংসদ
              </h1>
              <p className="text-xs text-slate-600 font-medium">
                কেন্দ্রীয় কার্যালয়: ঢাকা, বাংলাদেশ | যোগাযোগ: +880 1711-223344
              </p>
              <p className="text-xs text-slate-500">
                ইমেইল: bagishik.um@gmail.com | ওয়েবসাইট: bagishik.org
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs mb-1">
              অফিসিয়াল আর্থিক ভাউচার ও প্রতিবেদন
            </div>
            <p className="text-xs text-slate-500">তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
          </div>
        </div>

        {/* Highlighted Income / Expense Summary Banner */}
        <div className="grid grid-cols-3 gap-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-200 mb-8 text-center">
          <div>
            <p className="text-xs text-slate-600 font-semibold">মোট আয়</p>
            <p className="text-lg sm:text-xl font-bold text-emerald-700 mt-1">৳ {totalIncome.toLocaleString('en-IN')}</p>
          </div>
          <div className="border-x border-emerald-200">
            <p className="text-xs text-slate-600 font-semibold">মোট ব্যয়</p>
            <p className="text-lg sm:text-xl font-bold text-rose-600 mt-1">৳ {totalExpense.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-xs text-slate-600 font-semibold">অবশিষ্ট উদ্বৃত্ত</p>
            <p className="text-lg sm:text-xl font-bold text-teal-700 mt-1">৳ {surplus.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Itemized Transactions Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-800 text-white text-xs sm:text-sm">
                <th className="p-3.5 rounded-l-xl">তারিখ</th>
                <th className="p-3.5">খাত / ক্যাটাগরি</th>
                <th className="p-3.5">বিবরণ</th>
                <th className="p-3.5">দাতা / গ্রহীতা</th>
                <th className="p-3.5">ধরন</th>
                <th className="p-3.5 rounded-r-xl text-right">পরিমাণ (টাকা)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {filteredFinances.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="p-3.5 text-slate-600">{item.date}</td>
                  <td className="p-3.5 font-bold text-slate-800">{item.category}</td>
                  <td className="p-3.5 text-slate-600">{item.description}</td>
                  <td className="p-3.5 text-slate-600">{item.donorOrRecipient}</td>
                  <td className="p-3.5">
                    {item.type === 'income' ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">আয়</span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-bold text-xs">ব্যয়</span>
                    )}
                  </td>
                  <td className={`p-3.5 font-bold text-right ${item.type === 'income' ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {item.type === 'income' ? '+' : '-'} ৳ {item.amount.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Voucher Footer Signatures */}
        <div className="mt-16 pt-8 border-t border-slate-300 flex justify-between items-center text-xs text-slate-600">
          <div className="text-center">
            <div className="w-36 border-b border-slate-400 mb-2"></div>
            <p className="font-bold">অর্থ সম্পাদক</p>
            <p>বাগীশিক উ.মা সংসদ</p>
          </div>
          <div className="text-center">
            <div className="w-36 border-b border-slate-400 mb-2"></div>
            <p className="font-bold">সাধারণ সম্পাদক</p>
            <p>বাগীশিক উ.মা সংসদ</p>
          </div>
          <div className="text-center">
            <div className="w-36 border-b border-slate-400 mb-2"></div>
            <p className="font-bold">সভাপতি</p>
            <p>বাগীশিক উ.মা সংসদ</p>
          </div>
        </div>
      </div>
    </div>
  );
};
