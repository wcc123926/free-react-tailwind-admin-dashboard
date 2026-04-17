import { useState } from "react";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  MoreDotIcon,
  DollarLineIcon,
  BoxIconLine,
  GroupIcon,
  PieChartIcon,
} from "../../icons";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import Badge from "../ui/badge/Badge";

interface MetricItem {
  icon: React.ReactNode;
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  bgColor: string;
  iconColor: string;
}

export default function BusinessOverview() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  const metrics: MetricItem[] = [
    {
      icon: <DollarLineIcon className="size-5" />,
      title: "Monthly Revenue",
      value: "$128,430",
      change: "+12.5%",
      isPositive: true,
      bgColor: "bg-brand-50 dark:bg-brand-500/15",
      iconColor: "text-brand-500 dark:text-brand-400",
    },
    {
      icon: <BoxIconLine className="size-5" />,
      title: "Total Orders",
      value: "1,856",
      change: "-8.2%",
      isPositive: false,
      bgColor: "bg-success-50 dark:bg-success-500/15",
      iconColor: "text-success-600 dark:text-success-500",
    },
    {
      icon: <GroupIcon className="size-5" />,
      title: "New Customers",
      value: "523",
      change: "+18.3%",
      isPositive: true,
      bgColor: "bg-info-50 dark:bg-blue-light-500/15",
      iconColor: "text-blue-light-500 dark:text-blue-light-400",
    },
    {
      icon: <PieChartIcon className="size-5" />,
      title: "Avg. Order Value",
      value: "$69.20",
      change: "+5.8%",
      isPositive: true,
      bgColor: "bg-warning-50 dark:bg-warning-500/15",
      iconColor: "text-warning-600 dark:text-orange-400",
    },
  ];

  const quickStats = [
    {
      label: "Pending Orders",
      value: "23",
      color: "warning",
    },
    {
      label: "Completed Orders",
      value: "1,456",
      color: "success",
    },
    {
      label: "Canceled Orders",
      value: "37",
      color: "error",
    },
    {
      label: "Active Users",
      value: "1,280",
      color: "primary",
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Business Overview
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Key metrics and performance for current month
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500 dark:text-gray-400">Period:</span>
            <span className="font-medium text-gray-800 dark:text-white/90">
              Apr 01 - Apr 18, 2026
            </span>
          </div>
          <div className="relative inline-block">
            <button className="dropdown-toggle" onClick={toggleDropdown}>
              <MoreDotIcon className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 size-6" />
            </button>
            <Dropdown
              isOpen={isOpen}
              onClose={closeDropdown}
              className="w-40 p-2"
            >
              <DropdownItem
                onItemClick={closeDropdown}
                className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
              >
                View Details
              </DropdownItem>
              <DropdownItem
                onItemClick={closeDropdown}
                className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
              >
                Export Report
              </DropdownItem>
            </Dropdown>
          </div>
        </div>
      </div>

      {/* 主要指标网格 */}
      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/50"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-lg ${metric.bgColor}`}
              >
                <div className={metric.iconColor}>{metric.icon}</div>
              </div>
              <Badge
                color={metric.isPositive ? "success" : "error"}
                size="sm"
              >
                {metric.isPositive ? <ArrowUpIcon /> : <ArrowDownIcon />}
                {metric.change}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {metric.title}
              </p>
              <h4 className="mt-1 text-xl font-bold text-gray-800 dark:text-white/90">
                {metric.value}
              </h4>
            </div>
          </div>
        ))}
      </div>

      {/* 快速统计和趋势 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 订单状态概览 */}
        <div className="lg:col-span-2 rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/50">
          <h4 className="text-base font-semibold text-gray-800 dark:text-white/90 mb-4">
            Order Status Overview
          </h4>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {quickStats.map((stat, index) => (
              <div key={index} className="text-center">
                <Badge
                  color={
                    stat.color as "primary" | "success" | "error" | "warning"
                  }
                >
                  {stat.label}
                </Badge>
                <p className="mt-2 text-lg font-bold text-gray-800 dark:text-white/90">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 收入趋势 */}
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/50">
          <h4 className="text-base font-semibold text-gray-800 dark:text-white/90 mb-4">
            Revenue Trend
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Week 1
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full dark:bg-gray-700">
                  <div
                    className="h-2 bg-brand-500 rounded-full"
                    style={{ width: "65%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                  $32.5K
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Week 2
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full dark:bg-gray-700">
                  <div
                    className="h-2 bg-brand-500 rounded-full"
                    style={{ width: "78%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                  $39.0K
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Week 3
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full dark:bg-gray-700">
                  <div
                    className="h-2 bg-brand-500 rounded-full"
                    style={{ width: "55%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                  $27.5K
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Week 4
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full dark:bg-gray-700">
                  <div
                    className="h-2 bg-brand-500 rounded-full"
                    style={{ width: "85%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                  $42.5K
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
