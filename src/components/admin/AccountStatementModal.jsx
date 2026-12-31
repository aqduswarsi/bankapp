import { brandName } from '../../brand';
import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Download, FileText, Phone, Mail } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function AccountStatementModal({ account, onClose }) {
  const [filter, setFilter] = useState("current_month");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const statementRef = useRef();

  const filters = [
    { value: "current_month", label: "Current Month" },
    { value: "prev_month", label: "Previous Month" },
    { value: "6_months", label: "6 Months" },
    { value: "current_year", label: "Current Year" },
    { value: "prev_year", label: "Previous Year" },
    { value: "custom", label: "Custom Range" },
  ];

  const fetchStatement = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");

      let url = `https://glbpay-master.onrender.com/api/home/statement/${account.accountNumber}?filter=${filter}`;

      if (filter === "custom" && fromDate && toDate) {
        url = `https://glbpay-master.onrender.com/api/home/statement/${account.accountNumber}?filter=custom&from=${fromDate}&to=${toDate}`;
      }

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();

      if (result.account) {
        setData(result);
        setShowPreview(true);
      } else {
        alert("No transactions found for this period");
      }
    } catch (error) {
      console.error("Statement error:", error);
      alert("Failed to fetch statement");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = async () => {
    if (!statementRef.current) return;

    try {
      const canvas = await html2canvas(statementRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`statement_${account.accountNumber}.pdf`);
    } catch (error) {
      console.error("PDF download error:", error);
      alert("Failed to download PDF");
    }
  };

  const formatCurrency = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatDateStatement = (date) => {
    return new Date(date)
      .toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
      .replace(/ /g, " ");
  };

  const getPeriodLabel = () => {
    if (filter === "custom" && fromDate && toDate) {
      return `${formatDateStatement(fromDate)} - ${formatDateStatement(toDate)}`;
    }
    const now = new Date();
    let start, end;

    if (filter === "current_month") {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else if (filter === "prev_month") {
      start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      end = new Date(now.getFullYear(), now.getMonth(), 0);
    } else if (filter === "current_year") {
      start = new Date(now.getFullYear(), 0, 1);
      end = new Date(now.getFullYear(), 11, 31);
    } else if (filter === "prev_year") {
      start = new Date(now.getFullYear() - 1, 0, 1);
      end = new Date(now.getFullYear() - 1, 11, 31);
    } else {
      start = new Date(now.getFullYear(), now.getMonth() - 6, 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    }
    return `${formatDateStatement(start)} - ${formatDateStatement(end)}`;
  };

  if (showPreview && data) {
    return createPortal(
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="relative bg-white rounded-2xl w-full max-w-5xl max-h-[95vh] overflow-y-auto shadow-2xl">
          {/* Sticky Header (UI only, not part of PDF) */}
          <div className="fin-admin sticky top-0 border-b border-teal-200/20 p-4 flex flex-wrap gap-2 justify-between items-center z-10">
            <div className="flex items-center gap-3">
              <FileText size={20} className="text-teal-300" />
              <h2 className="font-bold text-lg text-white">Account Statement</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={downloadPDF}
                className="flex items-center gap-2 px-4 py-2 fin-ocean rounded-lg transition-all text-sm font-semibold"
              >
                <Download size={16} /> Download PDF
              </button>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <X size={20} className="text-slate-300" />
              </button>
            </div>
          </div>

          {/* ==== PDF CONTENT (IndusInd-style layout) ==== */}
          <div ref={statementRef} className="bg-white text-[#1a1a1a]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
            {/* Top Banner */}
            <div className="flex justify-between items-start px-8 pt-8 pb-6" style={{ backgroundColor: "#FBEAE4" }}>
              <div
                className="text-white px-5 py-4 rounded-md"
                style={{ backgroundColor: "#E15B3F" }}
              >
                <p className="text-xs opacity-90 leading-tight">Account Statement</p>
                <p className="text-base font-bold leading-tight mt-0.5">{data.account.number}</p>
              </div>
              <div className="text-right">
                <h1 className="text-3xl font-extrabold" style={{ color: "#D94A2F" }}>
                  {brandName}
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">Digital Banking</p>
              </div>
            </div>

            {/* Customer Address + Date/Period */}
            <div className="flex justify-between items-start px-8 pt-6 pb-4" style={{ backgroundColor: "#FBEAE4" }}>
              <div>
                <p className="font-bold text-gray-800 text-sm">{data.account.holder}</p>
                <p className="text-sm text-gray-600 mt-0.5 max-w-xs">
                  {data.account.address || "N/A"}
                  {data.account.city && `, ${data.account.city}`}
                  {data.account.state && `, ${data.account.state}`}
                  {data.account.pincode && ` ${data.account.pincode}`}
                </p>
                <div className="flex flex-wrap gap-4 mt-2">
                  <p className="text-xs text-gray-600 flex items-center gap-1">
                    <Phone size={12} /> Mob.No / Tel.: {data.account.phone || "N/A"}
                  </p>
                  <p className="text-xs text-gray-600 flex items-center gap-1">
                    <Mail size={12} /> {data.account.email || "N/A"}
                  </p>
                </div>
              </div>
              <div className="text-right text-sm">
                <p>
                  <span className="text-gray-500">Date: </span>
                  <span className="font-semibold text-gray-800">{formatDateStatement(new Date())}</span>
                </p>
                <p className="mt-1">
                  <span className="text-gray-500">Period: </span>
                  <span className="font-semibold text-gray-800">{getPeriodLabel()}</span>
                </p>
              </div>
            </div>

            <div className="px-8 pb-8 pt-6">
              {/* Customer Details */}
              <p className="text-sm font-bold text-gray-800 mb-2">Customer Details</p>
              <div className="border rounded-md overflow-hidden mb-6" style={{ borderColor: "#F0C4B6" }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ backgroundColor: "#FBEAE4" }}>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Name</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Holding Status</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Customer ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t" style={{ borderColor: "#F0C4B6" }}>
                      <td className="px-4 py-2 text-sm text-gray-800">{data.account.holder}</td>
                      <td className="px-4 py-2 text-sm text-gray-600">Primary Holder</td>
                      <td className="px-4 py-2 text-sm text-gray-600">{data.account.number}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Account Summary */}
              <p className="text-sm font-bold text-gray-800 mb-2">Account Summary</p>
              <div className="border rounded-md overflow-hidden mb-6" style={{ borderColor: "#F0C4B6" }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ backgroundColor: "#FBEAE4" }}>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Account No.</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Account Type</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Currency</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Lien Amount</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t" style={{ borderColor: "#F0C4B6" }}>
                      <td className="px-4 py-2 text-sm text-gray-800">{data.account.number}</td>
                      <td className="px-4 py-2 text-sm text-gray-600">Savings Account</td>
                      <td className="px-4 py-2 text-sm text-gray-600">INR</td>
                      <td className="px-4 py-2 text-sm text-gray-600">0.00</td>
                      <td className="px-4 py-2 text-sm text-gray-800">{formatCurrency(data.summary.closing)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Transaction History */}
              <p className="text-sm font-bold text-gray-800 mb-2">Transaction History</p>
              <div className="border rounded-md overflow-hidden mb-3" style={{ borderColor: "#F0C4B6" }}>
                <div className="flex justify-between items-center px-4 py-2 text-xs" style={{ backgroundColor: "#FBEAE4" }}>
                  <p>
                    <span className="font-semibold text-gray-700">Statement Period: </span>
                    <span className="text-gray-600">{getPeriodLabel()}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-gray-700">Branch IFSC Code: </span>
                    <span className="text-gray-600">GLBP0001570</span>
                  </p>
                </div>
                <div className="px-4 py-1.5 text-xs border-t" style={{ borderColor: "#F0C4B6", backgroundColor: "#FBEAE4" }}>
                  <span className="font-semibold text-gray-700">Nomination Registered: </span>
                  <span className="text-gray-600">No</span>
                </div>
              </div>

              <div className="border rounded-md overflow-hidden" style={{ borderColor: "#F0C4B6" }}>
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ backgroundColor: "#FBEAE4" }}>
                      <th className="px-3 py-2 text-left font-semibold text-gray-600">Date</th>
                      <th className="px-3 py-2 text-left font-semibold text-gray-600">Particulars</th>
                      <th className="px-3 py-2 text-left font-semibold text-gray-600">Chq No/Ref No</th>
                      <th className="px-3 py-2 text-right font-semibold text-gray-600">Withdrawal</th>
                      <th className="px-3 py-2 text-right font-semibold text-gray-600">Deposit</th>
                      <th className="px-3 py-2 text-right font-semibold text-gray-600">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.transactions.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-8 text-gray-500">
                          No transactions found
                        </td>
                      </tr>
                    ) : (
                      data.transactions.map((t, i) => (
                        <tr key={i} className="border-t" style={{ borderColor: "#F0C4B6" }}>
                          <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{formatDateStatement(t.date)}</td>
                          <td className="px-3 py-2 text-gray-700">{t.particulars}</td>
                          <td className="px-3 py-2 text-gray-500">{t.ref}</td>
                          <td className="px-3 py-2 text-right text-gray-700">
                            {t.withdrawal > 0 ? formatCurrency(t.withdrawal) : "0.00"}
                          </td>
                          <td className="px-3 py-2 text-right text-gray-700">
                            {t.deposit > 0 ? formatCurrency(t.deposit) : "0.00"}
                          </td>
                          <td className="px-3 py-2 text-right text-gray-800 font-medium">
                            {formatCurrency(t.balance)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-4 border-t" style={{ borderColor: "#F0C4B6" }}>
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  This is a computer generated statement and does not require signature. For any queries or details on
                  our products &amp; services, please call our Phone Banking Numbers: 1860-267-7777 (within India) and
                  +91 22 4406 6666 (Outside India) or write to us at "support@glbpay.com" or visit us at www.glbpay.com.
                </p>
                <p className="text-[10px] text-gray-500 mt-1">
                  *Any discrepancies in this statement should be brought to the notice of the bank within seven days.
                  *This is a computer generated statement and so valid without signature.
                </p>
                <p className="text-[10px] text-gray-400 mt-2">
                  This statement was generated from {brandName} on {new Date().toLocaleString("en-IN")}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  // ==== FILTER MODAL ====
  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="fin-admin fin-workspace relative fin-dialog border border-cyan-300/20 rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-400/20 border border-cyan-300/30 flex items-center justify-center">
            <FileText size={24} className="text-cyan-300" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Account Statement</h3>
            <p className="text-xs text-slate-400">
              {account?.holderName} • #{account?.accountNumber}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1.5">
              Select Period
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-teal-300"
            >
              {filters.map((f) => (
                <option key={f.value} value={f.value} className="bg-[#0b222e]">
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {filter === "custom" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                  From Date
                </label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-teal-300"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                  To Date
                </label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-teal-300"
                />
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm"
            >
              Cancel
            </button>
            <button
              onClick={fetchStatement}
              disabled={loading || (filter === "custom" && (!fromDate || !toDate))}
              className="flex-1 py-2.5 fin-ocean text-white font-bold rounded-xl transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Loading...</>
              ) : (
                <><Download size={16} /> Generate</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}