import { motion } from 'framer-motion';
import { 
  HomeIcon,
  ChartBarIcon,
  UsersIcon,
  CogIcon,
  DocumentTextIcon,
  BellIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', icon: HomeIcon, current: true },
  { name: 'Analytics', icon: ChartBarIcon, current: false },
  { name: 'Team', icon: UsersIcon, current: false },
  { name: 'Reports', icon: DocumentTextIcon, current: false },
  { name: 'Notifications', icon: BellIcon, current: false },
  { name: 'Settings', icon: CogIcon, current: false },
];

export function Sidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:border-r lg:border-gray-200 lg:dark:border-gray-700 lg:bg-white lg:dark:bg-gray-800"
    >
      <div className="flex flex-col flex-1 min-h-0 pt-20">
        <div className="flex-1 flex flex-col pb-4 overflow-y-auto">
          <nav className="mt-8 flex-1 px-4 space-y-2">
            {navigation.map((item, index) => (
              <motion.a
                key={item.name}
                href="#"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className={`group flex items-center px-3 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${
                  item.current
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-blue-700 dark:text-blue-300 border-l-4 border-blue-500'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-6 w-6 transition-colors duration-200 ${
                    item.current
                      ? 'text-blue-500'
                      : 'text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300'
                  }`}
                />
                {item.name}
              </motion.a>
            ))}
          </nav>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex-shrink-0 p-4"
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-4">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              Upgrade to Pro
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
              Get advanced features and unlimited access.
            </p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium py-2 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200">
              Upgrade Now
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}