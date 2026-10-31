import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { TrendingUp, Users, Award, Percent, DollarSign, Sparkles } from 'lucide-react';
import { LeadCrmService } from '../../services/leadCrmService';

export const LeadReportsView: React.FC = () => {
  const metrics = LeadCrmService.getDashboardMetrics();
  const allLeads = LeadCrmService.getAllLeads();

  // Source distribution
  const sourceMap: Record<string, number> = {};
  allLeads.forEach(l => {
    sourceMap[l.leadSource] = (sourceMap[l.leadSource] || 0) + 1;
  });
  const sourceData = Object.entries(sourceMap).map(([name, value]) => ({ name, value }));

  // Temperature distribution
  const tempMap: Record<string, number> = { 'Çok Sıcak': 0, 'Sıcak': 0, 'Orta': 0, 'Soğuk': 0 };
  allLeads.forEach(l => {
    tempMap[l.leadTemperature] = (tempMap[l.leadTemperature] || 0) + 1;
  });
  const tempData = Object.entries(tempMap).map(([name, value]) => ({ name, value }));

  // Programs distribution
  const progMap: Record<string, number> = {};
  allLeads.forEach(l => {
    l.interestedPrograms.forEach(p => {
      progMap[p] = (progMap[p] || 0) + 1;
    });
  });
  const progData = Object.entries(progMap).map(([name, value]) => ({ name, count: value }));

  const COLORS = ['#7C3AED', '#F97316', '#3B82F6', '#10B981', '#EC4899', '#6366F1', '#F59E0B'];
  const TEMP_COLORS: Record<string, string> = {
    'Çok Sıcak': '#DC2626',
    'Sıcak': '#F59E0B',
    'Orta': '#2563EB',
    'Soğuk': '#64748B'
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-xl font-black text-slate-900">CRM Raporları & Satış Performansı</h2>
        <p className="text-xs text-slate-500 font-medium">Aday kaynakları, sıcaklık dağılımı, dönüşüm oranları ve ilgi analitiği</p>
      </div>

      {/* Top Stat Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-purple-50 border border-purple-200">
          <span className="text-xs font-bold text-brand-purple block uppercase">Toplam Aday</span>
          <span className="text-2xl font-black text-brand-purple">{metrics.totalLeads}</span>
        </div>
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200">
          <span className="text-xs font-bold text-emerald-800 block uppercase">Kayıt Dönüşüm</span>
          <span className="text-2xl font-black text-emerald-800">%{metrics.conversionRate}</span>
        </div>
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200">
          <span className="text-xs font-bold text-blue-800 block uppercase">Görüşme Yapılan</span>
          <span className="text-2xl font-black text-blue-800">{metrics.meetingsConducted}</span>
        </div>
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-800 block uppercase">
          <span className="text-xs font-bold text-amber-900 block uppercase">Verilen Teklif</span>
          <span className="text-2xl font-black text-amber-900">{metrics.offersMade}</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Source Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900">Aday Edinme Kaynakları Dağılımı</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={50}
                  dataKey="value"
                  label={({ name, percent }: any) => `${name} (%${(percent * 100).toFixed(0)})`}
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900">Aday Sıcaklık Durumu Dağılımı</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tempData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }: any) => `${name}: ${value}`}
                >
                  {tempData.map((entry) => (
                    <Cell key={entry.name} fill={TEMP_COLORS[entry.name] || '#64748B'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Programs Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 lg:col-span-2">
          <h3 className="text-sm font-black text-slate-900">Programlara Göre Aday Talebi</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progData} margin={{ top: 20, right: 30, left: 0, bottom: 40 }}>
                <XAxis dataKey="name" angle={-15} textAnchor="end" interval={0} tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#7C3AED" radius={[8, 8, 0, 0]} name="Aday Sayısı" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};
