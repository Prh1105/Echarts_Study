import React, { useEffect, useRef } from "react";
import EChartsReact from "echarts-for-react";
import * as echarts from "echarts";

type EChartsOption = echarts.EChartsOption;

function Dashboard() {
  const chartRef = useRef(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const option: EChartsOption = {
    legend: {},
    tooltip: {},
    dataset: {
      // 用 dimensions 指定了维度的顺序。直角坐标系中，如果 X 轴 type 为 category，
      // 默认把第一个维度映射到 X 轴上，后面维度映射到 Y 轴上。
      // 如果不指定 dimensions，也可以通过指定 series.encode
      // 完成映射，参见后文。
      dimensions: ["product", "2015", "2016", "2017",'2018'],
      source: [
        { product: "Matcha Latte", "2015": 43.3, "2016": 85.8, "2017": 93.7 },
        { product: "Milk Tea", "2015": 83.1, "2016": 73.4, "2017": 55.1 },
        { product: "Cheese Cocoa", "2015": 86.4, "2016": 65.2, "2017": 82.5 },
        { product: "Walnut Brownie", "2015": 72.4, "2016": 53.9, "2017": 39.1 },
      ],
    },
    xAxis: { type: "category" },
    yAxis: {},
    color: [
        '#dd6b66',
        '#759aa0',
        '#e69d87',
        '#8dc1a9',
        '#ea7e53',
        '#eedd78',
        '#73a373',
        '#73b9bc',
        '#7289ab',
        '#91ca8c',
        '#f49f42'
      ],
    series: [{ type: "bar", }, { type: "bar" }, { type: "bar" },{ type: "bar" }],
  };
  useEffect(() => {
    if (chartRef.current) {
      // 初始化图表
      chartInstance.current = echarts.init(chartRef.current);
      // 配置图表
      chartInstance.current.setOption({
        legend: {},
        tooltip: {},
        dataset: {
          source: [
            ["product", "2012", "2013", "2014", "2015"],
            ["Matcha Latte", 41.1, 30.4, 65.1, 53.3],
            ["Milk Tea", 86.5, 92.1, 85.7, 83.1],
            ["Cheese Cocoa", 24.1, 67.2, 79.5, 86.4],
          ],
        },
        xAxis: [
          { type: "category", gridIndex: 0 },
          { type: "category", gridIndex: 1 },
        ],
        yAxis: [{ gridIndex: 0 }, { gridIndex: 1 }],
        grid: [{ bottom: "55%" }, { top: "55%" }],
        series: [
          // 这几个系列会出现在第一个直角坐标系中，每个系列对应到 dataset 的每一行。
          { type: "bar", seriesLayoutBy: "row", xAxisIndex: 0, yAxisIndex: 0 },
          { type: "bar", seriesLayoutBy: "row", xAxisIndex: 0, yAxisIndex: 0 },
          { type: "bar", seriesLayoutBy: "row", xAxisIndex: 0, yAxisIndex: 0 },
          // 这几个系列会出现在第二个直角坐标系中，每个系列对应到 dataset 的每一列。
          {
            type: "bar",
            seriesLayoutBy: "column",
            xAxisIndex: 1,
            yAxisIndex: 1,
          },
          {
            type: "bar",
            seriesLayoutBy: "column",
            xAxisIndex: 1,
            yAxisIndex: 1,
          },
          {
            type: "bar",
            seriesLayoutBy: "column",
            xAxisIndex: 1,
            yAxisIndex: 1,
          },
          {
            type: "bar",
            seriesLayoutBy: "column",
            xAxisIndex: 1,
            yAxisIndex: 1,
          },
        ],
      });
    }
    // 组件卸载时销毁实例，防止内存泄漏
    return () => {
      chartInstance.current?.dispose();
    };
  }, []);
  return (
    <div>
      <h1>📊 仪表盘</h1>
      <p>欢迎来到 ECharts Dashboard</p>
      <EChartsReact option={option} style={{ height: 400 }} />
      <div ref={chartRef} style={{ width: "100%", height: 400 }} />
    </div>
  );
}

export default Dashboard;
