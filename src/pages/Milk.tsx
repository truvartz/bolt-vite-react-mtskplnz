import React from 'react';
import { Milk as MilkIcon, TrendingUp } from 'lucide-react';
import { mockMilkRecords, mockAnimals } from '../data/mockData';
import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts';

const mockWeeklyData = [
  { day: 'Mon', amount: 1200 },
  { day: 'Tue', amount: 1280 },
  { day: 'Wed', amount: 1350 },
  { day: 'Thu', amount: 1320 },
  { day: 'Fri', amount: 1400 },
  { day: 'Sat', amount: 1380 },
  { day: 'Sun', amount: 1350 }
];

export default function Milk() {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-xl p-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <MilkIcon className="w-8 h-8 text-blue-400" />
          Milk Production Management
        </h1>
        <p className="text-gray-400 mt-2">Track and analyze milk production data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-xl p-6">
          <p className="text-gray-400 text-sm">Today's Production</p>
          <p className="text-3xl font-bold text-white mt-2">1,350L</p>
          <p className="text-green-400 text-sm mt-2">+5.2% from yesterday</p>
        </div>
        <div className="glass-card rounded-xl p-6">
          <p className="text-gray-400 text-sm">Average Per Cow</p>
          <p className="text-3xl font-bold text-white mt-2">30L</p>
          <p className="text-gray-400 text-sm mt-2">45 milking cows</p>
        </div>
        <div className="glass-card rounded-xl p-6">
          <p className="text-gray-400 text-sm">This Month</p>
          <p className="text-3xl font-bold text-white mt-2">35,280L</p>
          <p className="text-blue-400 text-sm mt-2">26 days recorded</p>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-400" />
          Weekly Production Trend
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockWeeklyData}>
              <defs>
                <linearGradient id="milkGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <YAxis hide />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(31, 41, 55, 0.8)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#milkGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Recent Milk Records</h3>
        <div className="space-y-3">
          {mockMilkRecords.map((record) => {
            const animal = mockAnimals.find(a => a.id === record.animalId);
            return (
              <div key={record.id} className="glass-effect rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-medium">{animal?.earTag} - {animal?.name}</p>
                    <p className="text-gray-400 text-sm">{record.session} session</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{record.amount}L</p>
                    <p className="text-gray-400 text-sm">{new Date(record.date).toLocaleDateString()}</p>
                  </div>
                </div>
                {record.fatPercentage && (
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-gray-400">Fat: </span>
                      <span className="text-white">{record.fatPercentage}%</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Protein: </span>
                      <span className="text-white">{record.proteinPercentage}%</span>
                    </div>
                    <div>
                      <span className="text-gray-400">SCC: </span>
                      <span className="text-white">{record.somaticCellCount?.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
