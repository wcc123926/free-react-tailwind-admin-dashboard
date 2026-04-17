import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoxIconLine,
  GroupIcon,
  DollarLineIcon,
  PieChartIcon,
} from "../../icons";
import Badge from "../ui/badge/Badge";

export default function EcommerceMetrics() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
      {/* <!-- Metric Item Start: Total Revenue --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-brand-50 rounded-xl dark:bg-brand-500/15">
            <DollarLineIcon className="text-brand-500 size-6 dark:text-brand-400" />
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            12.5%
          </Badge>
        </div>
        <div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total Revenue
          </span>
          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
            $128,430
          </h4>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Compared to $114,200 last month
          </p>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start: Total Orders --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-success-50 rounded-xl dark:bg-success-500/15">
            <BoxIconLine className="text-success-600 size-6 dark:text-success-500" />
          </div>
          <Badge color="error">
            <ArrowDownIcon />
            8.2%
          </Badge>
        </div>
        <div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total Orders
          </span>
          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
            1,856
          </h4>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Compared to 2,022 last month
          </p>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start: Total Customers --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-info-50 rounded-xl dark:bg-blue-light-500/15">
            <GroupIcon className="text-blue-light-500 size-6 dark:text-blue-light-400" />
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            15.3%
          </Badge>
        </div>
        <div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total Customers
          </span>
          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
            3,782
          </h4>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Compared to 3,280 last month
          </p>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start: Conversion Rate --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-warning-50 rounded-xl dark:bg-warning-500/15">
            <PieChartIcon className="text-warning-600 size-6 dark:text-orange-400" />
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            2.8%
          </Badge>
        </div>
        <div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Conversion Rate
          </span>
          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
            4.85%
          </h4>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Compared to 4.72% last month
          </p>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}
    </div>
  );
}
