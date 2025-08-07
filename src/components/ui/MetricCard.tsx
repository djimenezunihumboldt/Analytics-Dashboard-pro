import { motion } from 'framer-motion';
import { 
  CurrencyDollarIcon, 
  ShoppingCartIcon, 
  UsersIcon, 
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import { MetricCard as MetricCardType } from '../../types';
import { useAnimations } from '../../hooks/useAnimations';

const iconMap = {
  CurrencyDollarIcon,
  ShoppingCartIcon,
  UsersIcon,
  ChartBarIcon
};

interface MetricCardProps {
  metric: MetricCardType;
  index: number;
}

export function MetricCard({ metric, index }: MetricCardProps) {
  const { scaleIn } = useAnimations();
  const Icon = iconMap[metric.icon as keyof typeof iconMap];
  const isPositive = metric.trend === 'up';

  return (
    <motion.div
      {...scaleIn}
      transition={{ ...scaleIn.transition, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.02, 
        y: -4,
        transition: { duration: 0.2 }
      }}
      className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-5`} />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${metric.color} shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
            isPositive 
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' 
              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}>
            {isPositive ? (
              <ArrowUpIcon className="w-3 h-3" />
            ) : (
              <ArrowDownIcon className="w-3 h-3" />
            )}
            <span>{Math.abs(metric.change)}%</span>
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {metric.title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {metric.value}
          </p>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <motion.div 
        className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-0 transition-opacity duration-300`}
        whileHover={{ opacity: 0.1 }}
      />
    </motion.div>
  );
}