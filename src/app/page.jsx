'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Crisp SVG Icons
const IconBarChart = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconClose = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconDownload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const IconUpload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const IconBot = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="12" x="4" y="8" rx="2" /><path d="M12 8V4H8" /><path d="M2 14h2" /><path d="M20 14h2" />
  </svg>
);

const IconSend = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const IconTrendingUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
);

const IconShield = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconGrid = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
  </svg>
);

const IconCode = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
);

export default function Home() {
  const [activeTab, setActiveTab] = useState('Executive Overview');
  const [kpiData, setKpiData] = useState(null);
  const [revenueData, setRevenueData] = useState(null);
  const [queryResults, setQueryResults] = useState(null);
  const [sqlInput, setSqlInput] = useState('SELECT region, SUM(revenue) FROM sales_analytics GROUP BY region;');

  // Filters
  const [timeFilter, setTimeFilter] = useState('YTD');
  const [regionFilter, setRegionFilter] = useState('All Regions');

  // Custom Widgets State
  const [customWidgets, setCustomWidgets] = useState([
    { id: 'w1', title: 'Regional Revenue Distribution', type: 'Doughnut' },
    { id: 'w2', title: 'Customer Acquisition Funnel', type: 'Bar' },
    { id: 'w3', title: 'Quarterly Sales Forecast ($1.8M)', type: 'Line' }
  ]);
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false);
  const [newWidgetTitle, setNewWidgetTitle] = useState('');
  const [newWidgetType, setNewWidgetType] = useState('Bar');

  // CSV Importer State
  const [showImportModal, setShowImportModal] = useState(false);
  const [csvRawText, setCsvRawText] = useState('Region,Quarter,Revenue,Margin\nNorth America,Q1,450000,68%\nEMEA,Q1,320000,55%\nAPAC,Q1,280000,72%');
  const [importStatus, setImportStatus] = useState(null);

  // AI Analyst Assistant State
  const [showAiDrawer, setShowAiDrawer] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { sender: 'bot', text: 'Hello! I am InsightPulse AI Analyst. Ask me about your MRR growth, sales funnel, or custom SQL data trends!' }
  ]);
  const [aiInputText, setAiInputText] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    fetch('/api/bi/overview').then(r => r.json()).then(d => { if (d.success) setKpiData(d.data); });
    fetch('/api/bi/charts/revenue').then(r => r.json()).then(d => { if (d.success) setRevenueData(d.data); });
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages]);

  const handleExecuteQuery = async (e) => {
    e?.preventDefault();
    try {
      const res = await fetch('/api/bi/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: sqlInput })
      }).then(r => r.json());
      if (res.success) setQueryResults(res);
    } catch (err) {
      console.error(err);
    }
  };

  const handleImportCsv = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/bi/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csvContent: csvRawText, datasetName: 'Business_Analytics_Q3.csv' })
      }).then(r => r.json());
      if (res.success) {
        setImportStatus(res);
        setTimeout(() => setShowImportModal(false), 1200);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddWidget = (e) => {
    e.preventDefault();
    if (!newWidgetTitle) return;
    setCustomWidgets([...customWidgets, { id: Date.now().toString(), title: newWidgetTitle, type: newWidgetType }]);
    setNewWidgetTitle('');
    setShowAddWidgetModal(false);
  };

  const handleAiSubmit = (e) => {
    e.preventDefault();
    if (!aiInputText.trim()) return;

    const userQuery = aiInputText.trim();
    const newMsgList = [...aiMessages, { sender: 'user', text: userQuery }];
    setAiMessages(newMsgList);
    setAiInputText('');

    setTimeout(() => {
      let botResponse = "Analyzing your business data... Monthly Recurring Revenue (MRR) grew by +18.4% this quarter, led by North America SaaS Enterprise expansions.";
      const q = userQuery.toLowerCase();
      if (q.includes('mrr') || q.includes('revenue')) {
        botResponse = `Current MRR is $142,850 (+18.4% YoY). Total ARR run-rate is projected at $1.71M.`;
      } else if (q.includes('cac') || q.includes('churn')) {
        botResponse = `Customer Acquisition Cost (CAC) dropped to $284 (-8.2%), while Net Churn remains low at 1.18%.`;
      } else if (q.includes('region') || q.includes('best')) {
        botResponse = `North America is your highest performing region contributing 48% of total revenue.`;
      }

      setAiMessages([...newMsgList, { sender: 'bot', text: botResponse }]);
    }, 500);
  };

  const exportCSVReport = () => {
    const headers = ['Month', 'SaaS Revenue ($k)', 'E-Commerce ($k)', 'Enterprise Services ($k)'];
    const rows = (revenueData?.months || []).map((m, i) => [
      m,
      revenueData.saasRevenue[i],
      revenueData.ecommerceRevenue[i],
      revenueData.enterpriseServices[i]
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `insightpulse_bi_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // High-Contrast Dark Mode Chart Configurations
  const lineChartData = {
    labels: revenueData?.months || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'SaaS Enterprise',
        data: revenueData?.saasRevenue || [68, 74, 82, 91, 105, 118, 126, 134, 142, 158, 170, 185],
        borderColor: '#06B6D4',
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'E-Commerce',
        data: revenueData?.ecommerceRevenue || [45, 48, 52, 58, 64, 70, 72, 79, 85, 92, 104, 115],
        borderColor: '#818CF8',
        backgroundColor: 'rgba(129, 140, 248, 0.15)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#F9FAFB', // Bright high-contrast white font for legends!
          font: {
            family: 'Inter',
            size: 13,
            weight: '600'
          },
          usePointStyle: true,
          padding: 16
        }
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.95)',
        titleColor: '#F9FAFB',
        bodyColor: '#38BDF8',
        borderColor: 'rgba(6, 182, 212, 0.4)',
        borderWidth: 1,
        padding: 12
      }
    },
    scales: {
      x: {
        ticks: { color: '#9CA3AF', font: { family: 'Inter', size: 11 } },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      },
      y: {
        ticks: { color: '#9CA3AF', font: { family: 'Inter', size: 11 } },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      }
    }
  };

  const doughnutData = {
    labels: ['North America', 'EMEA', 'APAC', 'LATAM'],
    datasets: [
      {
        data: [48, 26, 18, 8],
        backgroundColor: ['#06B6D4', '#818CF8', '#10B981', '#F59E0B'],
        borderWidth: 0
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#F9FAFB', // Bright high-contrast white font!
          font: { family: 'Inter', size: 12, weight: '600' },
          padding: 14
        }
      }
    }
  };

  const funnelBarData = {
    labels: ['Impressions', 'Signups', 'Trial Users', 'Paying MRR'],
    datasets: [
      {
        label: 'Conversion Funnel',
        data: [120000, 24000, 8500, 3200],
        backgroundColor: ['rgba(6, 182, 212, 0.8)', 'rgba(129, 140, 248, 0.8)', 'rgba(16, 185, 129, 0.8)', 'rgba(245, 158, 11, 0.8)'],
        borderRadius: 8
      }
    ]
  };

  const cohortData = [
    { cohort: 'Jan Cohort', m1: '100%', m2: '88%', m3: '82%', m4: '79%', m5: '76%' },
    { cohort: 'Feb Cohort', m1: '100%', m2: '90%', m3: '85%', m4: '81%', m5: '78%' },
    { cohort: 'Mar Cohort', m1: '100%', m2: '92%', m3: '86%', m4: '84%', m5: '80%' }
  ];

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '20px' }}>
      {/* Top BI Header */}
      <header className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '4px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="/logo.png" alt="InsightPulse BI Logo" style={{ width: '36px', height: '36px', borderRadius: '8px', objectFit: 'cover' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              InsightPulse BI
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Enterprise Business Intelligence, Cohort Heatmaps & SQL Analytics Engine</p>
          </div>
        </div>

        {/* Dynamic Tab Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.3)', padding: '4px', borderRadius: '10px' }}>
          {['Executive Overview', 'Dashboard Builder', 'SQL Query Studio', 'Security & Settings'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`tab-btn ${activeTab === tab ? 'active' : ''}`}>
              {tab === 'Executive Overview' && <IconBarChart />}
              {tab === 'Dashboard Builder' && <IconGrid />}
              {tab === 'SQL Query Studio' && <IconCode />}
              {tab === 'Security & Settings' && <IconShield />}
              {tab}
            </button>
          ))}

          {activeTab !== 'Executive Overview' && (
            <button
              onClick={() => setActiveTab('Executive Overview')}
              style={{ background: 'rgba(244, 63, 94, 0.2)', color: '#F43F5E', border: '1px solid rgba(244, 63, 94, 0.4)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              title="Close Current View & Return to Overview"
            >
              <IconClose /> Close View
            </button>
          )}
        </div>

        {/* Action Header Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div onClick={() => setShowAiDrawer(true)} style={{ color: '#A5B4FC', cursor: 'pointer', padding: '8px 12px', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600 }}>
            <IconBot /> AI Analyst
          </div>
          <button onClick={() => setShowImportModal(true)} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-color)', color: '#FFF', padding: '8px 14px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
            <IconUpload /> Import CSV
          </button>
          <button onClick={exportCSVReport} className="glow-btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            <IconDownload /> Export PDF/CSV
          </button>
        </div>
      </header>

      {/* DYNAMIC SCREEN VIEWS */}

      {/* VIEW 1: EXECUTIVE OVERVIEW */}
      {activeTab === 'Executive Overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Global BI Filters */}
          <div className="glass-panel" style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>BI Analytics Filter Scope:</span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <select value={timeFilter} onChange={e => setTimeFilter(e.target.value)} style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem' }}>
                <option value="Today">Today</option>
                <option value="7 Days">Last 7 Days</option>
                <option value="30 Days">Last 30 Days</option>
                <option value="YTD">Year to Date (YTD)</option>
              </select>

              <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)} style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem' }}>
                <option value="All Regions">All Regions</option>
                <option value="North America">North America</option>
                <option value="EMEA">EMEA</option>
                <option value="APAC">APAC</option>
              </select>
            </div>
          </div>

          {/* Top Executive KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div className="glass-panel" style={{ padding: '18px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>MONTHLY RECURRING REVENUE</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '4px 0', color: '#06B6D4' }}>
                ${kpiData ? kpiData.mrr.current.toLocaleString() : '142,850'}
              </h2>
              <span className="kpi-badge kpi-positive"><IconTrendingUp /> +18.4% YoY</span>
            </div>

            <div className="glass-panel" style={{ padding: '18px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>ANNUAL RUN RATE (ARR)</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '4px 0', color: '#6366F1' }}>
                ${kpiData ? kpiData.arr.current.toLocaleString() : '1,714,200'}
              </h2>
              <span className="kpi-badge kpi-positive"><IconTrendingUp /> +22.1% YoY</span>
            </div>

            <div className="glass-panel" style={{ padding: '18px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>CAC (ACQUISITION COST)</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '4px 0', color: '#34D399' }}>
                ${kpiData ? kpiData.cac.current : '284'}
              </h2>
              <span className="kpi-badge kpi-positive"><IconTrendingUp /> -8.2% Improved</span>
            </div>

            <div className="glass-panel" style={{ padding: '18px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>NET CHURN RATE</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '4px 0', color: '#F59E0B' }}>
                {kpiData ? kpiData.churnRate.current : '1.18'}%
              </h2>
              <span className="kpi-badge kpi-positive"><IconTrendingUp /> -0.4% Low Risk</span>
            </div>
          </div>

          {/* Interactive Visualizations Row 1 */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F9FAFB', marginBottom: '14px' }}>Multi-Segment Revenue Growth ($k)</h3>
              <div style={{ height: '280px' }}>
                <Line data={lineChartData} options={chartOptions} />
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F9FAFB', marginBottom: '14px' }}>Regional Revenue Share</h3>
              <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>
            </div>
          </div>

          {/* Interactive Visualizations Row 2: Cohort Retention Grid */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F9FAFB', marginBottom: '14px' }}>Customer Cohort Retention Heatmap (%)</h3>
            <table className="bi-table">
              <thead>
                <tr>
                  <th>Cohort Month</th>
                  <th>Month 1</th>
                  <th>Month 2</th>
                  <th>Month 3</th>
                  <th>Month 4</th>
                  <th>Month 5</th>
                </tr>
              </thead>
              <tbody>
                {cohortData.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700, color: '#FFF' }}>{row.cohort}</td>
                    <td><span className="kpi-badge kpi-positive">{row.m1}</span></td>
                    <td><span className="kpi-badge kpi-positive">{row.m2}</span></td>
                    <td><span className="kpi-badge kpi-positive">{row.m3}</span></td>
                    <td><span className="kpi-badge kpi-positive">{row.m4}</span></td>
                    <td><span className="kpi-badge kpi-positive">{row.m5}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: CUSTOM DASHBOARD BUILDER */}
      {activeTab === 'Dashboard Builder' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFF' }}>Custom Widget Configurator</h2>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setShowAddWidgetModal(true)} className="glow-btn" style={{ fontSize: '0.8rem', padding: '6px 14px' }}>
                  <IconPlus /> Add Custom Chart
                </button>
                <button onClick={() => setActiveTab('Executive Overview')} style={{ background: 'rgba(244, 63, 94, 0.15)', color: '#F43F5E', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '6px 14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                  <IconClose /> Close View
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
              {customWidgets.map(w => (
                <div key={w.id} className="glass-panel" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38BDF8' }}>{w.title}</h3>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: '4px', color: '#E5E7EB' }}>{w.type} Chart</span>
                  </div>
                  <div style={{ height: '220px' }}>
                    {w.type === 'Bar' ? <Bar data={funnelBarData} options={chartOptions} /> : w.type === 'Line' ? <Line data={lineChartData} options={chartOptions} /> : <Doughnut data={doughnutData} options={doughnutOptions} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: SQL QUERY STUDIO */}
      {activeTab === 'SQL Query Studio' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFF' }}>SQL Analytics Engine & Query Runner</h2>
              <button onClick={() => setActiveTab('Executive Overview')} style={{ background: 'rgba(244, 63, 94, 0.15)', color: '#F43F5E', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '6px 14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                <IconClose /> Close View
              </button>
            </div>

            <form onSubmit={handleExecuteQuery} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <textarea
                value={sqlInput}
                onChange={e => setSqlInput(e.target.value)}
                rows={3}
                style={{ width: '100%', fontFamily: 'JetBrains Mono, monospace', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--border-color)', color: '#A5B4FC', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}
              />
              <div>
                <button type="submit" className="glow-btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Run SQL Aggregation</button>
              </div>
            </form>

            {queryResults && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>Query Executed: <code style={{ color: '#34D399' }}>{queryResults.executedQuery}</code></span>
                  <span>Execution Time: {queryResults.executionTimeMs}ms</span>
                </div>
                <table className="bi-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Region</th>
                      <th>Segment</th>
                      <th>Revenue</th>
                      <th>Margin</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queryResults.data.map(r => (
                      <tr key={r.id}>
                        <td style={{ fontFamily: 'JetBrains Mono', color: '#A5B4FC' }}>{r.id}</td>
                        <td>{r.region}</td>
                        <td>{r.segment}</td>
                        <td style={{ fontWeight: 700, color: '#06B6D4' }}>{r.revenue}</td>
                        <td style={{ color: '#34D399' }}>{r.margin}</td>
                        <td><span className="kpi-badge kpi-positive">{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 4: SECURITY & SETTINGS */}
      {activeTab === 'Security & Settings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFF' }}>Security, Row Level Access & Data Refresh Settings</h2>
              <button onClick={() => setActiveTab('Executive Overview')} style={{ background: 'rgba(244, 63, 94, 0.15)', color: '#F43F5E', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '6px 14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                <IconClose /> Close View
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
              <div className="glass-panel" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#A5B4FC', marginBottom: '14px' }}>Row Level Security (RLS) Rules</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
                  <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>North America Managers</span>
                    <strong style={{ color: '#34D399' }}>Full Access</strong>
                  </div>
                  <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>EMEA Analyst Role</span>
                    <strong style={{ color: '#A5B4FC' }}>Region Restricted</strong>
                  </div>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#A5B4FC', marginBottom: '14px' }}>Real-Time Data Refresh Rate</h3>
                <select style={{ width: '100%', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '10px', borderRadius: '8px', fontSize: '0.85rem' }}>
                  <option>Every 15 Seconds (Live Stream)</option>
                  <option>Every 1 Minute</option>
                  <option>Every 5 Minutes</option>
                </select>
                <p style={{ fontSize: '0.75rem', color: '#34D399', marginTop: '12px' }}>✅ Database Engine: PostgreSQL 16 (Latency 14ms)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING AI BOT DRAWER */}
      {showAiDrawer && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', width: '360px', height: '480px', zIndex: 1000 }} className="glass-panel">
          <div style={{ padding: '14px 18px', background: 'rgba(0,0,0,0.4)', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconBot />
              <strong style={{ fontSize: '0.9rem', color: '#FFF' }}>InsightPulse AI Analyst</strong>
            </div>
            <button onClick={() => setShowAiDrawer(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <IconClose />
            </button>
          </div>

          <div style={{ padding: '14px', height: '360px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {aiMessages.map((m, idx) => (
              <div key={idx} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', background: m.sender === 'user' ? 'var(--accent-indigo)' : 'rgba(255,255,255,0.06)', color: '#FFF', padding: '10px 14px', borderRadius: '12px', maxWidth: '82%', fontSize: '0.82rem', lineHeight: '1.4' }}>
                {m.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleAiSubmit} style={{ padding: '10px 14px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '8px' }}>
            <input type="text" value={aiInputText} onChange={e => setAiInputText(e.target.value)} placeholder="Ask BI analyst..." style={{ flex: 1, background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '8px 12px', borderRadius: '8px', fontSize: '0.8rem' }} />
            <button type="submit" className="glow-btn" style={{ padding: '8px 12px' }}><IconSend /></button>
          </form>
        </div>
      )}

      {/* CSV IMPORT MODAL */}
      {showImportModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '520px', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFF' }}>Import CSV Business Dataset</h3>
              <button onClick={() => setShowImportModal(false)} style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', color: '#F43F5E', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer' }}><IconClose /></button>
            </div>

            <form onSubmit={handleImportCsv} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <textarea value={csvRawText} onChange={e => setCsvRawText(e.target.value)} rows={6} style={{ width: '100%', fontFamily: 'JetBrains Mono, monospace', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }} />
              {importStatus && <p style={{ fontSize: '0.8rem', color: '#34D399' }}>✅ {importStatus.importedRows} rows parsed cleanly!</p>}
              <button type="submit" className="glow-btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Parse & Index Dataset</button>
            </form>
          </div>
        </div>
      )}

      {/* ADD WIDGET MODAL */}
      {showAddWidgetModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFF' }}>Add Custom Widget</h3>
              <button onClick={() => setShowAddWidgetModal(false)} style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', color: '#F43F5E', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer' }}><IconClose /></button>
            </div>

            <form onSubmit={handleAddWidget} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Widget Title</label>
                <input type="text" value={newWidgetTitle} onChange={e => setNewWidgetTitle(e.target.value)} placeholder="e.g. Q3 Sales Breakdown" required style={{ width: '100%', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '8px', borderRadius: '8px', fontSize: '0.85rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Visualization Type</label>
                <select value={newWidgetType} onChange={e => setNewWidgetType(e.target.value)} style={{ width: '100%', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', color: '#FFF', padding: '8px', borderRadius: '8px', fontSize: '0.85rem' }}>
                  <option value="Bar">Bar Chart</option>
                  <option value="Doughnut">Doughnut Chart</option>
                  <option value="Line">Line Area Chart</option>
                </select>
              </div>
              <button type="submit" className="glow-btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Add Widget to Dashboard</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
