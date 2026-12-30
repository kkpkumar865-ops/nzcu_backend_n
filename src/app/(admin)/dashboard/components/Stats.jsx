'use client'

import './Stats.css'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import ReactApexChart from 'react-apexcharts'
import { Card, CardBody, CardFooter, CardTitle, Col, Form, Row } from 'react-bootstrap'
import { useGetDashboardQuery, useGetDashboardRevenueQuery, useGetDashboardStaticsQuery } from '@/lib/api'
import { useState } from 'react'
import useDebounce from '@/utils/useDebounce'

const Stats = () => {
  const [graphYear, setGraphYear] = useState()

  const [filter, setFilter] = useState('alltime')
  const [filterStats, setFilterStats] = useState('alltime')

  const statsFilterOptions = [
    { value: 'today', label: 'Today' },
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'month', label: 'Month' },
    { value: 'alltime', label: 'All Time' },
    { value: 'year', label: 'Year' },
  ]

  const debounceYear = useDebounce(graphYear, 500)
  const debounceFilter = useDebounce(filter, 500)
  const debounceFilterStats = useDebounce(filterStats, 500)

  const { data: dashboardData } = useGetDashboardQuery({ year: debounceYear })
  const { data: revenueData } = useGetDashboardRevenueQuery({ filter: debounceFilter })
  const { data: staticData } = useGetDashboardStaticsQuery({ filter: debounceFilterStats })
  const dashboardStats = staticData?.data ?? {}
  const totalCommission = dashboardStats.totalCommission ?? {}
  const totalDrivers = dashboardStats.totalDrivers ?? 0
  const activeDrivers = dashboardStats.activeDrivers ?? 0
  const inactiveDrivers = Math.max(totalDrivers - activeDrivers, 0)
  const totalTrips = dashboardStats.totalTrips ?? 0
  const ongoingTrips = dashboardStats.ongoingTrips ?? 0
  const completedTrips = dashboardStats.completedTrips ?? 0
  const cancelledTrips = dashboardStats.cancelledTrips ?? 0
  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value ?? 0)
  const formatNumber = (value) => new Intl.NumberFormat('en-IN').format(value ?? 0)

  const userYearlyOptions = {
    series: [
      {
        name: 'Users Joined',
        type: 'bar',
        data: dashboardData?.data?.usersJoined?.length > 0 ? dashboardData?.data?.usersJoined?.map((ele) => ele) : [],
      },
      // {
      //   name: 'Views',
      //   type: 'area',
      //   data: dashboardData?.data?.usersJoined?.length > 0 ? dashboardData?.data?.usersJoined?.map((ele) => ele) : [],
      // },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        dashboardData?.data?.trends?.daily?.length > 0
          ? dashboardData?.data?.trends?.daily?.map((ele) => ele?._id)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#1DD1C7', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  const driverYearlyOptions = {
    series: [
      {
        name: 'Drivers Joined',
        type: 'bar',
        data: dashboardData?.data?.driversJoined?.length > 0 ? dashboardData?.data?.driversJoined?.map((ele) => ele) : [],
      },
      // {
      //   name: 'Debit',
      //   type: 'area',
      //   data: dashboardData?.data?.trends?.revenue?.length > 0 ? dashboardData?.data?.trends?.revenue?.map((ele) => ele?.totalDebit) : [],
      // },
      // {
      //   name: 'Transaction',
      //   type: 'area',
      //   data: dashboardData?.data?.trends?.revenue?.length > 0 ? dashboardData?.data?.trends?.revenue?.map((ele) => ele?.transactionCount) : [],
      // },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        dashboardData?.data?.trends?.revenue?.length > 0
          ? dashboardData?.data?.trends?.revenue?.map((ele) => ele?._id)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#1DD1C7', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  const fleetYearlyOptions = {
    series: [
      {
        name: 'Fleets Joined',
        type: 'bar',
        data: dashboardData?.data?.fleetsJoined?.length > 0 ? dashboardData?.data?.fleetsJoined?.map((ele) => ele) : [],
      },
      // {
      //   name: 'Clicks',
      //   type: 'area',
      //   data: [8, 12, 7, 17, 21, 11, 5, 9, 7, 29, 12, 35],
      // },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        dashboardData?.data?.trends?.userGrowth?.length > 0
          ? dashboardData?.data?.trends?.userGrowth?.map((ele) => ele?._id)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#1DD1C7', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  // Drivrer

  const chartOptionsDriver = {
    chart: {
      type: 'pie',
    },
    labels: ['Active', 'Inactive'],
    legend: {
      position: 'bottom',
    },
  }

  const chartSeriesDriver = [
    activeDrivers,
    inactiveDrivers,
  ]

  // trips percentage

  const chartOptionsTips = {
    chart: {
      type: 'pie',
    },
    labels: ['Ongoing', 'Completed', 'Cancelled'],
    legend: {
      position: 'bottom',
    },
  }

  const chartSeriesTips = [
    ongoingTrips,
    completedTrips,
    cancelledTrips,
  ]

  // revenue distribution pie chart

  const chartOptions = {
    chart: {
      type: 'pie',
    },
    labels: ['Total Revenue', 'Avg. Revenue'],
    legend: {
      position: 'bottom',
    },
  }

  // revenue graph

  const revenueGraphOptions = {
    series: [
      {
        name: 'Revenue Data',
        type: 'bar',
        data: revenueData?.data?.chartData?.length > 0 ? revenueData?.data?.chartData?.map((ele) => ele?.revenue) : [],
      },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        revenueData?.data?.chartData?.length > 0
          ? revenueData?.data?.chartData?.map((ele) => ele?.label)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#1DD1C7', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  return (
    <div className="dashboard-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Dashboard Analytics</h1>
          <p className="hero-subtitle">Real-time insights and performance metrics</p>
        </div>
        <div className="hero-wave">
          <svg width="100%" height="64" viewBox="0 0 1440 64" fill="currentColor">
            <path d="M0,32L48,37.3C96,43,192,53,288,53.3C384,53,480,43,576,37.3C672,32,768,32,864,37.3C960,43,1056,53,1152,53.3C1248,53,1344,43,1392,37.3L1440,32L1440,64L1392,64C1344,64,1248,64,1152,64C1056,64,960,64,864,64C768,64,672,64,576,64C480,64,384,64,288,64C192,64,96,64,48,64L0,64Z"></path>
          </svg>
        </div>
      </div>
      <Col xs={12} className="my-4 px-3">
        <div className="rounded-3 bg-white p-3 shadow-sm border">
          <div className="d-flex flex-wrap gap-3">
            {statsFilterOptions.map((option) => {
              const isActive = filterStats === option.value

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilterStats(option.value)}
                  className="border-0 rounded-3 px-4 py-3 fw-semibold"
                  style={{
                    minWidth: '140px',
                    background: isActive ? 'linear-gradient(135deg, #0f766e 0%, #1DD1C7 100%)' : '#eef7f5',
                    color: isActive ? '#ffffff' : '#155e55',
                    boxShadow: isActive ? '0 10px 24px rgba(31, 163, 138, 0.28)' : 'none',
                    transition: 'all 0.2s ease',
                  }}>
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      </Col>
      <div className="dashboard-content">
        {/* Stats Cards Grid */}
        <div className="stats-grid">
          {/* Vehicle Analytics Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-blue"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-blue-gradient">
                  <IconifyIcon icon="solar:garage-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Total Vehicles</p>
                  <h3 className="stat-value">{formatNumber(dashboardStats.totalVehicles)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-blue"></span>
                <span>Live tracking active</span>
              </div>
            </div>
          </div>

          {/* Driver Analytics Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-green"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-green-gradient">
                  <IconifyIcon icon="solar:users-group-rounded-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Total Drivers</p>
                  <h3 className="stat-value">{formatNumber(totalDrivers)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-green"></span>
                <span>{formatNumber(activeDrivers)} active drivers</span>
              </div>
            </div>
          </div>





          {/* Trips Completed Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-blue"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-blue-gradient">
                  <IconifyIcon icon="solar:check-circle-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Completed Trips</p>
                  <h3 className="stat-value">{formatNumber(completedTrips)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-orange"></span>
                <span>{dashboardStats.completedTripsPercent ?? 0}% completion rate</span>
              </div>
            </div>
          </div>

          {/* Ongoing Trips Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-green"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-green-gradient">
                  <IconifyIcon icon="solar:refresh-circle-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Ongoing Trips</p>
                  <h3 className="stat-value">{formatNumber(ongoingTrips)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-blue"></span>
                <span>{dashboardStats.ongoingTripsPercent ?? 0}% currently active</span>
              </div>
            </div>
          </div>

          {/* Cancelled Trips Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-purple"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-purple-gradient">
                  <IconifyIcon icon="solar:close-circle-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Cancelled Trips</p>
                  <h3 className="stat-value">{formatNumber(cancelledTrips)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-purple"></span>
                <span>{dashboardStats.cancelledTripsPercent ?? 0}% cancellation rate</span>
              </div>
            </div>
          </div>

                    {/* Revenue Analytics Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-green"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-green-gradient">
                  <IconifyIcon icon="solar:graph-up-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Total Revenue</p>
                  <h3 className="stat-value">{formatCurrency(dashboardStats.totalRevenue)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-green"></span>
                <span>{formatNumber(totalTrips)} total trips</span>
              </div>
            </div>
          </div>

                    {/* Commission Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-purple"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-purple-gradient">
                  <IconifyIcon icon="solar:wallet-money-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Total Commission</p>
                  <h3 className="stat-value">{formatCurrency(totalCommission.totalCommission)}</h3>
                </div>
              </div>
              <div className="stat-footer">
                <span className="status-dot status-purple"></span>
                <span>{formatNumber(totalCommission.totalTransactions)} transactions</span>
              </div>
            </div>
          </div>
                    {/* Commission Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-orange"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-orange-gradient">
                  <IconifyIcon icon="solar:wallet-money-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Commission From Rides</p>
                  <h3 className="stat-value">{formatCurrency(dashboardStats?.totalCommission?.commissionFromRides)}</h3>
                </div>
              </div>
            </div>
          </div>
                    {/* Commission Card */}
          <div className="stat-card">
            <div className="stat-card-overlay overlay-purple"></div>
            <div className="stat-card-content">
              <div className="stat-header">
                <div className="stat-icon bg-purple-gradient">
                  <IconifyIcon icon="solar:wallet-money-line-duotone" style={{ color: 'white', fontSize: '24px' }} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Commission From Debt Settlements</p>
                  <h3 className="stat-value">{formatCurrency(dashboardStats?.totalCommission?.commissionFromDebtSettlements)}</h3>
                </div>
              </div>
       
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="charts-grid">
          {/* Driver Analytics Pie Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Driver Analytics</h3>
              <div className="status-dot status-blue"></div>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...chartOptionsDriver,
                  colors: ['#3B82F6', '#10B981'],
                  chart: {
                    ...chartOptionsDriver.chart,
                    foreColor: '#6B7280',
                  },
                  legend: {
                    ...chartOptionsDriver.legend,
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                series={chartSeriesDriver}
                type="pie"
                height={320}
              />
            </div>
          </div>

          {/* Trips Analytics Pie Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Trips Distribution</h3>
              <div className="status-dot status-green"></div>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...chartOptionsTips,
                  colors: ['#8B5CF6', '#EC4899', '#EF4444'],
                  chart: {
                    ...chartOptionsTips.chart,
                    foreColor: '#6B7280',
                  },
                  legend: {
                    ...chartOptionsTips.legend,
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                series={chartSeriesTips}
                type="pie"
                height={320}
              />
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="filter-section">
          <div className="filter-header">
            <h3 className="filter-title">Yearly Analytics</h3>
            <p className="filter-description">Filter data by year to see trends</p>
          </div>
          <div className="filter-controls">
            <input type="number" value={graphYear} onChange={(e) => setGraphYear(e.target.value)} placeholder="Enter Year" className="filter-input" />
          </div>
        </div>

        {/* Line Charts Grid */}
        <div className="line-charts-grid">
          {/* User Graph */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">User Growth Trends</h3>
              <div className="status-dot status-blue"></div>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...userYearlyOptions,
                  colors: ['#3B82F6', '#10B981'],
                  chart: {
                    ...userYearlyOptions.chart,
                    foreColor: '#6B7280',
                    background: 'transparent',
                  },
                  stroke: {
                    ...userYearlyOptions.stroke,
                    curve: 'smooth',
                    width: 3,
                  },
                  fill: {
                    ...userYearlyOptions.fill,
                    type: 'gradient',
                    gradient: {
                      type: 'vertical',
                      shadeIntensity: 1,
                      gradientToColors: ['#60A5FA'],
                      inverseColors: false,
                      opacityFrom: 0.8,
                      opacityTo: 0.2,
                      stops: [0, 90, 100],
                    },
                  },
                }}
                series={userYearlyOptions.series}
                height={350}
                type="line"
              />
            </div>
          </div>

          {/* Driver Graph */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Driver Registration Trends</h3>
              <div className="status-dot status-green"></div>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...driverYearlyOptions,
                  colors: ['#10B981', '#F59E0B'],
                  chart: {
                    ...driverYearlyOptions.chart,
                    foreColor: '#6B7280',
                    background: 'transparent',
                  },
                  stroke: {
                    ...driverYearlyOptions.stroke,
                    curve: 'smooth',
                    width: 3,
                  },
                  fill: {
                    ...driverYearlyOptions.fill,
                    type: 'gradient',
                    gradient: {
                      type: 'vertical',
                      shadeIntensity: 1,
                      gradientToColors: ['#34D399'],
                      inverseColors: false,
                      opacityFrom: 0.8,
                      opacityTo: 0.2,
                      stops: [0, 90, 100],
                    },
                  },
                }}
                series={driverYearlyOptions.series}
                height={350}
                type="line"
              />
            </div>
          </div>

          {/* Fleet Graph
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Fleet Growth Trends</h3>
              <div className="status-dot status-purple"></div>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...fleetYearlyOptions,
                  colors: ['#8B5CF6', '#EC4899'],
                  chart: {
                    ...fleetYearlyOptions.chart,
                    foreColor: '#6B7280',
                    background: 'transparent'
                  },
                  stroke: {
                    ...fleetYearlyOptions.stroke,
                    curve: 'smooth',
                    width: 3
                  },
                  fill: {
                    ...fleetYearlyOptions.fill,
                    type: 'gradient',
                    gradient: {
                      type: 'vertical',
                      shadeIntensity: 1,
                      gradientToColors: ['#A78BFA'],
                      inverseColors: false,
                      opacityFrom: 0.8,
                      opacityTo: 0.2,
                      stops: [0, 90, 100]
                    }
                  }
                }}
                series={fleetYearlyOptions.series}
                height={350}
                type="line"
              />
            </div>
          </div> */}
        </div>

        {/* Revenue Analytics Section */}
        <div className="revenue-grid">
          {/* Revenue Pie Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Revenue Distribution</h3>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="select-input">
                <option value="alltime">All Time</option>
                <option value="month">Month</option>
                <option value="last7days">Week</option>
                <option value="today">Today</option>
              </select>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...chartOptions,
                  colors: ['#3B82F6', '#10B981'],
                  chart: {
                    ...chartOptions.chart,
                    foreColor: '#6B7280',
                  },
                  legend: {
                    ...chartOptions.legend,
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                series={[revenueData?.data?.totalRevenue || 0, revenueData?.data?.averageRevenue || 0]}
                type="pie"
                height={320}
              />
            </div>
          </div>

          {/* Revenue Graph */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Revenue Trends</h3>
              <div className="status-dot status-green"></div>
            </div>
            <div className="relative">
              <ReactApexChart
                options={{
                  ...revenueGraphOptions,
                  colors: ['#10B981', '#3B82F6'],
                  chart: {
                    ...revenueGraphOptions.chart,
                    foreColor: '#6B7280',
                    background: 'transparent',
                  },
                  stroke: {
                    ...revenueGraphOptions.stroke,
                    curve: 'smooth',
                    width: 3,
                  },
                  fill: {
                    ...revenueGraphOptions.fill,
                    type: 'gradient',
                    gradient: {
                      type: 'vertical',
                      shadeIntensity: 1,
                      gradientToColors: ['#34D399'],
                      inverseColors: false,
                      opacityFrom: 0.8,
                      opacityTo: 0.2,
                      stops: [0, 90, 100],
                    },
                  },
                }}
                series={revenueGraphOptions.series}
                height={320}
                type="line"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats

