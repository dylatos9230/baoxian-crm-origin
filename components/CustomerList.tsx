import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Customer, CustomerStage } from '../types';
import { getCustomers } from '../services/mockService';
import { Search, Filter, Phone, Mail, ChevronRight } from 'lucide-react';

export const CustomerList: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getCustomers().then(data => {
      setCustomers(data);
      setLoading(false);
    });
  }, []);

  const getStageColor = (stage: CustomerStage) => {
    switch (stage) {
      case CustomerStage.VISITOR: return 'bg-slate-100 text-slate-700';
      case CustomerStage.POTENTIAL: return 'bg-blue-100 text-blue-700';
      case CustomerStage.INTENT: return 'bg-indigo-100 text-indigo-700';
      case CustomerStage.HIGH_INTENT: return 'bg-purple-100 text-purple-700';
      case CustomerStage.ORDERED: return 'bg-amber-100 text-amber-700';
      case CustomerStage.ISSUED: return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.phone.includes(search) || 
                          c.email.includes(search);
    const matchesFilter = filter === 'all' || c.stage === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) return <div className="p-10 text-center text-slate-500">加载客户数据中...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between space-y-4 md:flex-row md:items-center md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">客户列表</h1>
          <p className="text-sm text-slate-500">追踪所有潜在及活跃保险线索。</p>
        </div>
        <div className="flex space-x-2">
           <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 text-sm font-medium shadow-sm">
             新增客户
           </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="搜索姓名、电话或邮箱..."
            className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-4 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-slate-400" />
          <select 
            className="rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 focus:border-brand-500 focus:outline-none"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">所有阶段</option>
            {Object.values(CustomerStage).map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">客户</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">阶段</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">进度</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">最后活跃</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {filteredCustomers.map((customer) => (
              <tr 
                key={customer.id} 
                onClick={() => navigate(`/customers/${customer.id}`)}
                className="cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                      {customer.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-slate-900">{customer.name}</div>
                      <div className="flex items-center text-xs text-slate-500 space-x-2">
                         <span className="flex items-center"><Phone className="h-3 w-3 mr-1"/> {customer.phone}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStageColor(customer.stage)}`}>
                    {customer.stage}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap align-middle">
                   <div className="w-full max-w-xs">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium text-slate-700">{customer.progress}%</span>
                      {customer.dropOffPoint && (
                        <span className="text-xs text-red-500 truncate max-w-[100px]" title={`流失于: ${customer.dropOffPoint}`}>
                          流失于 {customer.dropOffPoint.replace('Step', '步骤')}
                        </span>
                      )}
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${customer.progress === 100 ? 'bg-emerald-500' : 'bg-brand-500'}`} 
                        style={{ width: `${customer.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  {new Date(customer.lastActive).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap text-sm font-medium">
                  <ChevronRight className="h-5 w-5 text-slate-400 inline-block" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};