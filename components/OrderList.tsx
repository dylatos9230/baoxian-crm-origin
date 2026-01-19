import React, { useEffect, useState } from 'react';
import { getOrders } from '../services/mockService';
import { Order, OrderStatus } from '../types';
import { FileText, MoreHorizontal } from 'lucide-react';

export const OrderList: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders().then(data => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PAID: return 'bg-blue-100 text-blue-800';
      case OrderStatus.ISSUED: return 'bg-emerald-100 text-emerald-800';
      case OrderStatus.PENDING_PAY: return 'bg-amber-100 text-amber-800';
      case OrderStatus.FAILED: return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  if (loading) return <div className="p-10 text-center">加载订单中...</div>;

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-bold text-slate-900">订单列表</h1>
            <p className="text-sm text-slate-500">管理投保申请与保单。</p>
         </div>
         <div className="flex gap-2">
             <div className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm">
                <span className="text-slate-500">总保费:</span> <span className="font-bold text-slate-900">$142,500</span>
             </div>
         </div>
       </div>

       <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">订单号</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">产品</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">投保人</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">保费</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">创建日期</th>
              <th className="relative px-6 py-3"><span className="sr-only">Menu</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-600">
                  {order.id}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-slate-900">{order.productName}</div>
                  <div className="text-xs text-slate-500">{order.insuranceCompany}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {order.policyHolder}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                  ${order.premium.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  {new Date(order.createDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap text-sm font-medium">
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};