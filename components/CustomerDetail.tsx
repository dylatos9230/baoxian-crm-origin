import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CustomerDetail as CustomerDetailType, OrderStatus, FollowUpMethod } from '../types';
import { getCustomerById } from '../services/mockService';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  FileText, 
  Send,
  PlusCircle,
  Activity
} from 'lucide-react';

export const CustomerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<CustomerDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'timeline' | 'notes' | 'orders'>('notes');
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    if (id) {
      getCustomerById(id).then(data => {
        setCustomer(data);
        setLoading(false);
      });
    }
  }, [id]);

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    // In a real app, this would call an API
    alert(`Note added: ${newNote}`);
    setNewNote('');
  };

  if (loading) return <div className="p-10 text-center">加载详情中...</div>;
  if (!customer) return <div className="p-10 text-center">未找到客户</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate('/customers')} className="rounded-full p-2 hover:bg-slate-200">
          <ArrowLeft className="h-5 w-5 text-slate-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{customer.name}</h1>
          <p className="text-sm text-slate-500">ID: {customer.id} • <span className="text-brand-600 font-medium">{customer.stage}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Profile Card */}
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-slate-900">联系信息</h3>
            <div className="space-y-4">
              <div className="flex items-center text-slate-600">
                <Phone className="mr-3 h-5 w-5 text-slate-400" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center text-slate-600">
                <Mail className="mr-3 h-5 w-5 text-slate-400" />
                <a href={`mailto:${customer.email}`} className="hover:text-brand-600">{customer.email}</a>
              </div>
              <div className="flex items-center text-slate-600">
                <Globe className="mr-3 h-5 w-5 text-slate-400" />
                <span>{customer.language === 'en' ? 'English' : '中文'}</span>
              </div>
              <div className="flex items-center text-slate-600">
                <Clock className="mr-3 h-5 w-5 text-slate-400" />
                <span>最后活跃: {new Date(customer.lastActive).toLocaleDateString()}</span>
              </div>
            </div>

            <hr className="my-6 border-slate-100" />

            <h3 className="mb-4 text-lg font-bold text-slate-900">属性</h3>
            <div className="space-y-3">
               <div>
                 <span className="text-xs text-slate-500 uppercase">来源渠道</span>
                 <p className="font-medium text-slate-900">{customer.source}</p>
               </div>
               <div>
                 <span className="text-xs text-slate-500 uppercase">填写进度</span>
                 <div className="mt-1 flex items-center">
                    <div className="flex-1 bg-slate-100 rounded-full h-2 mr-2">
                        <div className="bg-brand-500 h-2 rounded-full" style={{ width: `${customer.progress}%` }}></div>
                    </div>
                    <span className="text-sm font-medium">{customer.progress}%</span>
                 </div>
               </div>
               {customer.tags.length > 0 && (
                   <div className="flex flex-wrap gap-2 mt-2">
                     {customer.tags.map(tag => (
                       <span key={tag} className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-md font-medium">
                         {tag}
                       </span>
                     ))}
                   </div>
               )}
            </div>
          </div>
        </div>

        {/* Right Column: Interaction Hub */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden min-h-[500px] flex flex-col">
            {/* Tabs */}
            <div className="border-b border-slate-200 bg-slate-50">
              <nav className="flex -mb-px">
                {[
                  { id: 'notes', name: '跟进记录', icon: FileText },
                  { id: 'orders', name: '订单记录', icon: FileText },
                  { id: 'timeline', name: '活动日志', icon: Activity },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 py-4 px-1 text-center border-b-2 text-sm font-medium flex items-center justify-center ${
                      activeTab === tab.id
                        ? 'border-brand-500 text-brand-600 bg-white'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <tab.icon className="mr-2 h-4 w-4" />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6 flex-1 bg-white">
              {activeTab === 'notes' && (
                <div className="flex flex-col h-full">
                  <div className="space-y-4 mb-6 flex-1 overflow-y-auto max-h-[400px]">
                    {customer.notes.map(note => (
                      <div key={note.id} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-semibold text-slate-800">{note.agent}</span>
                          <span className="text-xs text-slate-500">{new Date(note.date).toLocaleString()}</span>
                        </div>
                        <p className="text-slate-600 text-sm">{note.content}</p>
                        <div className="mt-2 flex items-center gap-2">
                           <span className="text-xs px-2 py-1 bg-white border border-slate-200 rounded text-slate-500">{note.method}</span>
                           {note.nextFollowUp && (
                             <span className="text-xs text-brand-600 font-medium">下次跟进: {new Date(note.nextFollowUp).toLocaleDateString()}</span>
                           )}
                        </div>
                      </div>
                    ))}
                    {customer.notes.length === 0 && <p className="text-slate-500 text-center py-8">暂无跟进记录。</p>}
                  </div>

                  <div className="mt-auto border-t border-slate-100 pt-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">新增跟进</label>
                    <textarea 
                      className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-brand-500 focus:outline-none"
                      rows={3}
                      placeholder="输入跟进详情..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                    ></textarea>
                    <div className="mt-3 flex justify-between items-center">
                      <div className="flex space-x-2">
                        {/* Mock method selector */}
                        <span className="text-xs text-slate-400">方式: 电话</span>
                      </div>
                      <button 
                        onClick={handleAddNote}
                        className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        保存记录
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                   <div className="flex justify-end mb-4">
                      <button className="flex items-center text-sm text-brand-600 font-medium hover:text-brand-800">
                         <PlusCircle className="h-4 w-4 mr-1"/> 手动创建订单
                      </button>
                   </div>
                   {customer.orders.length > 0 ? (
                     <div className="space-y-4">
                       {customer.orders.map(order => (
                         <div key={order.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-bold text-slate-900">{order.productName}</h4>
                                <p className="text-sm text-slate-500">{order.insuranceCompany}</p>
                              </div>
                              <span className={`px-2 py-1 rounded text-xs font-bold ${
                                order.status === OrderStatus.ISSUED ? 'bg-emerald-100 text-emerald-800' :
                                order.status === OrderStatus.PENDING_PAY ? 'bg-amber-100 text-amber-800' :
                                'bg-slate-100 text-slate-800'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                            <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                               <div>
                                 <span className="text-slate-500 block">保费</span>
                                 <span className="font-medium">${order.premium.toLocaleString()}</span>
                               </div>
                               <div>
                                 <span className="text-slate-500 block">订单号</span>
                                 <span className="font-mono">{order.id}</span>
                               </div>
                            </div>
                         </div>
                       ))}
                     </div>
                   ) : (
                     <div className="text-center py-10">
                        <p className="text-slate-500 mb-2">该客户暂无订单。</p>
                        <button className="text-brand-600 font-medium hover:underline">创建草稿订单</button>
                     </div>
                   )}
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="relative border-l-2 border-slate-200 ml-3 space-y-6 pl-6 py-2">
                   {customer.activity.map(act => (
                     <div key={act.id} className="relative">
                        <div className={`absolute -left-[31px] h-4 w-4 rounded-full border-2 border-white ${
                          act.type === 'visit' ? 'bg-blue-400' : 
                          act.type === 'edit' ? 'bg-amber-400' : 'bg-slate-400'
                        }`}></div>
                        <p className="text-xs text-slate-400 mb-1">{new Date(act.timestamp).toLocaleString()}</p>
                        <p className="text-sm text-slate-800 font-medium">{act.description}</p>
                     </div>
                   ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};