import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, Download, RefreshCw, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface Customer {
  id: string;
  name: string;
  phone: string;
  date: string;
  amount: number;
  orderCount: number;
  isFirstOrder: string;
  eligible: string;
  notes: string;
  totalSpent: number;
}

export default function CRM() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/customers");
      const data = await res.json();
      setCustomers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 text-gold font-bold mb-2 hover:underline">
              <ChevronLeft className="w-4 h-4" /> Back to Store
            </Link>
            <h1 className="text-3xl font-serif font-bold text-ink">Customer Tracker CRM</h1>
            <p className="text-gray-500 text-sm">Manage your orders and track first-time customers</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button 
              onClick={fetchCustomers}
              className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-gold outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Customer Name</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Phone Number</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Order Date</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Amount</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Order Count</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">First Order?</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Eligible?</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((c) => (
                  <tr 
                    key={c.id}
                    className={`transition-colors ${
                      c.eligible === "Eligible" ? "bg-emerald-50/30" : 
                      c.orderCount > 1 ? "bg-red-50/30" : "hover:bg-gray-50/50"
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-ink">{c.name}</td>
                    <td className="px-6 py-4 text-gray-600">{c.phone}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {new Date(c.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 font-bold">₹{c.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${c.orderCount > 1 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                        {c.orderCount}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold ${c.isFirstOrder === "Yes" ? 'text-emerald-600' : 'text-gray-400'}`}>
                        {c.isFirstOrder}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        c.eligible === "Eligible" ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {c.eligible}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-gold">₹{c.totalSpent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-4">
          {filtered.map((c) => (
            <motion.div 
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 rounded-3xl shadow-md border ${
                c.eligible === "Eligible" ? "bg-emerald-50/50 border-emerald-100" : 
                c.orderCount > 1 ? "bg-red-50/50 border-red-100" : "bg-white border-gray-100"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-serif font-bold text-lg text-ink">{c.name}</h3>
                  <p className="text-gray-500 text-sm">{c.phone}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gold text-lg">₹{c.amount}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                    {new Date(c.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Orders</p>
                  <p className="font-bold">{c.orderCount}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Total Spent</p>
                  <p className="font-bold text-emerald-600">₹{c.totalSpent}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Status</p>
                  <span className={`text-xs font-bold ${c.eligible === "Eligible" ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {c.eligible}
                  </span>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">First Order?</p>
                  <p className="font-bold text-sm">{c.isFirstOrder}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && !loading && (
          <div className="text-center py-24">
            <p className="text-gray-400">No customers found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
