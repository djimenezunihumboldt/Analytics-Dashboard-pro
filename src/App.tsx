import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { MetricCard } from './components/ui/MetricCard';
import { RevenueChart } from './components/charts/RevenueChart';
import { DepartmentChart } from './components/charts/DepartmentChart';
import { UserTable } from './components/ui/UserTable';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { metricCards } from './data/mockData';
import { useAnimations } from './hooks/useAnimations';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { fadeIn, staggerContainer } = useAnimations();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <LoadingSpinner size="lg" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-lg font-medium text-gray-600 dark:text-gray-400"
          >
            Loading Analytics Dashboard...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Sidebar />
      <div className="lg:pl-64 flex flex-col flex-1">
        <Header />
        
        <main className="flex-1">
          <motion.div
            {...staggerContainer}
            className="py-8 px-4 sm:px-6 lg:px-8"
          >
            {/* Welcome Section */}
            <motion.div
              {...fadeIn}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back, John! 👋
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Here's what's happening with your business today.
              </p>
            </motion.div>

            {/* Metrics Grid */}
            <motion.div
              {...staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            >
              <AnimatePresence>
                {metricCards.map((metric, index) => (
                  <MetricCard key={metric.id} metric={metric} index={index} />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <RevenueChart />
              <DepartmentChart />
            </div>

            {/* User Table */}
            <UserTable />

            {/* Bottom Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                { title: 'Average Response Time', value: '2.1s', change: '+12%', color: 'text-green-600' },
                { title: 'Server Uptime', value: '99.9%', change: '+0.1%', color: 'text-blue-600' },
                { title: 'Customer Satisfaction', value: '4.8/5', change: '+0.2%', color: 'text-purple-600' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
                >
                  <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    {stat.title}
                  </h4>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                    <span className={`text-sm font-medium ${stat.color}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default App;