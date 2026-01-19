import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Users, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

const funnelData = [
  { name: '访客', value: 4000 },
  { name: '开始报价', value: 2400 },
  { name: '高意向', value: 1200 },
  { name: '已下单', value: 600 },
  { name: '已出单', value: 480 },
];

const sourceData = [
  { name: 'SEO', value: 400 },
  { name: '广告投放', value: 300 },
  { name: '推荐', value: 300 },
  { name: '直接访问', value: 200 },
];

const COLORS = ['#0ea5e9', '#6366f1', '#8b5cf6', '#ec4899'];

const StatCard: React.FC<{ 
  title: string; 
  value: string; 
  trend?: string; 
  icon: React.ElementType; 
  color: string 
}> = ({ title, value, trend, icon: Icon, color }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      </div>
      <div className={`rounded-full p-3 ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
    {trend && (
      <div className="mt-4 flex items-center text-sm">
        <span className="font-medium text-emerald-600">{trend}</span>
        <span className="ml-2 text-slate-500">较上月</span>
      </div>
    )}
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">仪表盘</h1>
        <p className="text-slate-500">欢迎回来。这是您的今日保险业务概览。</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="活跃客户" 
          value="1,245" 
          trend="+12%" 
          icon={Users} 
          color="bg-brand-500" 
        />
        <StatCard 
          title="待处理报价" 
          value="85" 
          trend="+5%" 
          icon={AlertCircle} 
          color="bg-amber-500" 
        />
        <StatCard 
          title="已出保单" 
          value="342" 
          trend="+18%" 
          icon={CheckCircle} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="转化率" 
          value="12.5%" 
          trend="+2.1%" 
          icon={TrendingUp} 
          color="bg-indigo-500" 
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Funnel Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">转化漏斗</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={funnelData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">客户来源</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center space-x-6">
            {sourceData.map((entry, index) => (
              <div key={entry.name} className="flex items-center text-sm text-slate-600">
                <span className="mr-2 h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></span>
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};