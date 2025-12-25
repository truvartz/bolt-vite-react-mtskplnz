import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Beef, 
  Milk, 
  Heart, 
  AlertCircle, 
  TrendingUp, 
  Calendar,
  DollarSign
} from 'lucide-react';
import { mockDashboardStats, mockNotifications, mockAnimals } from '../data/mockData';
import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts';

// Mock chart data
const milkProductionData = [
  { day: 'Mon', amount: 1200 },
  { day: 'Tue', amount: 1280 },
  { day: 'Wed', amount: 1350 },
  { day: 'Thu', amount: 1320 },
  { day: 'Fri', amount: 1400 },
  { day: 'Sat', amount: 1380 },
  { day: 'Sun', amount: 1350 }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const stats = mockDashboardStats;
  const notifications = mockNotifications.filter(n => !n.read).slice(0, 5);

  const statCards = [
    {
      title: 'Total Animals',
      value: stats.totalAnimals,
      icon: Beef,
      color: 'purple',
      onClick: () => navigate('/animals')
    },
    {
      title: 'Milking Cows',
      value: stats.milkingCows,
      icon: Milk,
      color: 'blue',
      subtext: `${stats.avgDailyMilk}L/day avg`
    },
    {
      title: 'Pregnant Cows',
      value: stats.pregnantCows,
      icon: Heart,
      color: 'pink',
      subtext: `${stats.upcomingBirths} births soon`
    },
    {
      title: 'Open Cows',
      value: stats.openCows,
      icon: AlertCircle,
      color: 'orange',
      subtext: `${stats.avgOpenDays} days avg`,
      alert: stats.openCows > 5
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome to Dairy Farm Management
        </h1>
        <p className="text-gray-300">
          Here's your farm overview for today - {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            onClick={stat.onClick}
            className={`glass-card rounded-xl p-6 transition-all duration-300 hover:scale-105 ${
              stat.onClick ? 'cursor-pointer' : ''
            } ${stat.alert ? 'border-2 border-orange-500' : ''}`}
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-8 h-8 text-${stat.color}-400`} />
              {stat.alert && <AlertCircle className="w-5 h-5 text-orange-400" />}
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
            {stat.subtext && (
              <p className="text-sm text-gray-400 mt-2">{stat.subtext}</p>
            )}
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Milk Production Chart */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              Weekly Milk Production
            </h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={milkProductionData}>
                <defs>
                  <linearGradient id="milkGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(31, 41, 55, 0.8)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                  formatter={(value: number) => [`${value}L`, 'Milk']}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#8B5CF6"
                  fillOpacity={1}
                  fill="url(#milkGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="glass-effect rounded-lg p-3">
              <p className="text-xs text-gray-400">Today</p>
              <p className="text-lg font-bold text-white">{stats.avgDailyMilk}L</p>
            </div>
            <div className="glass-effect rounded-lg p-3">
              <p className="text-xs text-gray-400">This Week</p>
              <p className="text-lg font-bold text-white">9,280L</p>
            </div>
            <div className="glass-effect rounded-lg p-3">
              <p className="text-xs text-gray-400">Per Cow</p>
              <p className="text-lg font-bold text-white">30L</p>
            </div>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-400" />
            Recent Alerts
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No new notifications</p>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`glass-effect rounded-lg p-4 border-l-4 ${
                    notification.priority === 'urgent' ? 'border-red-500' :
                    notification.priority === 'high' ? 'border-orange-500' :
                    notification.priority === 'medium' ? 'border-yellow-500' :
                    'border-blue-500'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">{notification.title}</p>
                      <p className="text-gray-400 text-xs mt-1">{notification.message}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      notification.priority === 'urgent' ? 'bg-red-500/20 text-red-300' :
                      notification.priority === 'high' ? 'bg-orange-500/20 text-orange-300' :
                      notification.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-blue-500/20 text-blue-300'
                    }`}>
                      {notification.priority}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mt-2">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="w-full mt-4 py-2 glass-effect rounded-lg text-purple-300 hover:bg-white/10 transition-colors duration-200"
          >
            View All Notifications
          </button>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Upcoming Events</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Births this week</span>
              <span className="text-white font-bold">{stats.upcomingBirths}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Active treatments</span>
              <span className="text-white font-bold">{stats.activeTreatments}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Dry cows</span>
              <span className="text-white font-bold">{stats.dryCows}</span>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="w-6 h-6 text-pink-400" />
            <h3 className="text-lg font-semibold text-white">Reproduction</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Pregnant cows</span>
              <span className="text-white font-bold">{stats.pregnantCows}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Open cows</span>
              <span className="text-orange-300 font-bold">{stats.openCows}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Avg open days</span>
              <span className="text-white font-bold">{stats.avgOpenDays}</span>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-semibold text-white">Finance Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">This month income</span>
              <span className="text-green-300 font-bold">$45,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">This month expenses</span>
              <span className="text-red-300 font-bold">$28,500</span>
            </div>
            <div className="flex justify-between items-center border-t border-white/10 pt-3">
              <span className="text-gray-300">Net profit</span>
              <span className="text-white font-bold">$16,500</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
