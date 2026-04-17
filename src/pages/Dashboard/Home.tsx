import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import RecentOrders from "../../components/ecommerce/RecentOrders";
import DemographicCard from "../../components/ecommerce/DemographicCard";
import BusinessOverview from "../../components/ecommerce/BusinessOverview";
import PageMeta from "../../components/common/PageMeta";

export default function Home() {
  return (
    <>
      <PageMeta
        title="React.js Ecommerce Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* 业务概览 - 首屏主要内容 */}
        <div className="col-span-12">
          <BusinessOverview />
        </div>

        {/* 快速指标卡片 */}
        <div className="col-span-12">
          <EcommerceMetrics />
        </div>

        {/* 销售图表和月度目标 */}
        <div className="col-span-12 xl:col-span-8">
          <MonthlySalesChart />
        </div>

        <div className="col-span-12 xl:col-span-4">
          <MonthlyTarget />
        </div>

        {/* 统计图表 - 全宽 */}
        <div className="col-span-12">
          <StatisticsChart />
        </div>

        {/* 客户地理分布和最近订单 */}
        <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div>

        <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div>
      </div>
    </>
  );
}
