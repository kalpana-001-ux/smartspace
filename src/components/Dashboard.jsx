import React, { useState } from 'react';
import { TrendingUp, Users, FileCheck, Star, ArrowUpRight, ArrowRight, ShieldCheck } from 'lucide-react';

const Dashboard = ({ properties, setActiveTab }) => {
  const [selectedChartPoint, setSelectedChartPoint] = useState(null);

  // Mock data for the Price Trend Forecast SVG
  const forecastData = [
    { label: 'Jan', price: 125, change: 'Base' },
    { label: 'Feb', price: 128, change: '+2.4%' },
    { label: 'Mar', price: 132, change: '+5.6%' },
    { label: 'Apr', price: 130, change: '-1.5%' },
    { label: 'May', price: 138, change: '+6.1%' },
    { label: 'Jun', price: 145, change: '+16.0%' },
  ];

  // Mock data for the Neighborhood growth bars
  const neighborhoodData = [
    { name: 'South Extension', growth: 8.4, volume: 'High' },
    { name: 'Gurugram Phase 5', growth: 12.1, volume: 'Very High' },
    { name: 'Vasant Vihar', growth: 10.5, volume: 'Medium' },
    { name: 'Noida Sector 62', growth: 6.8, volume: 'High' },
    { name: 'Dwarka Sec 11', growth: 5.2, volume: 'Medium' },
  ];

  // SVG dimensions & plotting helpers
  const svgWidth = 500;
  const svgHeight = 220;
  const padding = 35;
  const chartWidth = svgWidth - padding * 2;
  const chartHeight = svgHeight - padding * 2;

  const minVal = 120;
  const maxVal = 150;
  const valRange = maxVal - minVal;

  const points = forecastData.map((d, i) => {
    const x = padding + (i / (forecastData.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((d.price - minVal) / valRange) * chartHeight;
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${padding + chartHeight} L ${points[0].x} ${padding + chartHeight} Z`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Welcome & Stats Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.25rem' }}>Welcome to SmartSpace</h1>
          <p style={{ color: 'var(--text-muted)' }}>City-wide real estate metrics, spatial matcher, and AI companion combined.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary" onClick={() => setActiveTab('companion')}>
            Ask AI Assistant <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="dashboard-grid">
        <div className="col-3 glass-card card-teal">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, uppercase: 'true' }}>City Price Index</span>
            <div style={{ padding: '0.4rem', borderRadius: '8px', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent-teal)' }}>
              <TrendingUp size={18} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>145.4</span>
            <span style={{ color: 'var(--accent-emerald)', fontSize: '0.85rem', fontWeight: 600 }}>+7.8% YoY</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Updated hourly for Delhi NCR</p>
        </div>

        <div className="col-3 glass-card card-indigo">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, uppercase: 'true' }}>Lifestyle Matchers</span>
            <div style={{ padding: '0.4rem', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-indigo)' }}>
              <Users size={18} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>24 Active</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Profiles</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Optimized spatial matches</p>
        </div>

        <div className="col-3 glass-card card-emerald">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, uppercase: 'true' }}>Listings Created</span>
            <div style={{ padding: '0.4rem', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)' }}>
              <FileCheck size={18} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>18 Portals</span>
            <span style={{ color: 'var(--accent-emerald)', fontSize: '0.85rem', fontWeight: 600 }}>100% Validated</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Bilingual translations generated</p>
        </div>

        <div className="col-3 glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, uppercase: 'true' }}>Trust Analytics</span>
            <div style={{ padding: '0.4rem', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-amber)' }}>
              <Star size={18} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>98.2%</span>
            <span style={{ color: 'var(--accent-indigo)', fontSize: '0.85rem', fontWeight: 600 }}>A+ Rating</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Secured by spatial audit engines</p>
        </div>
      </div>

      {/* Analytics & Charts Panel */}
      <div className="dashboard-grid">
        {/* SVG Line Chart */}
        <div className="col-8 glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>AI Market Analytics Index</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Predicted price forecast path vs actual value</p>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
              Delhi NCR Aggregate Index
            </div>
          </div>

          <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
            <svg 
              viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
              width="100%" 
              height="auto" 
              style={{ overflow: 'visible', cursor: 'crosshair' }}
            >
              {/* Gridlines */}
              {[120, 130, 140, 150].map((v) => {
                const y = padding + chartHeight - ((v - minVal) / valRange) * chartHeight;
                return (
                  <g key={v}>
                    <line 
                      x1={padding} 
                      y1={y} 
                      x2={svgWidth - padding} 
                      y2={y} 
                      stroke="rgba(255, 255, 255, 0.05)" 
                      strokeWidth="1"
                    />
                    <text 
                      x={padding - 8} 
                      y={y + 4} 
                      fill="var(--text-muted)" 
                      fontSize="9" 
                      textAnchor="end"
                    >
                      {v}k
                    </text>
                  </g>
                );
              })}

              {/* Area Gradient */}
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-teal)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--accent-teal)" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--accent-indigo)" />
                  <stop offset="50%" stopColor="var(--accent-teal)" />
                  <stop offset="100%" stopColor="var(--accent-emerald)" />
                </linearGradient>
              </defs>

              {/* Filled Area */}
              <path d={areaD} fill="url(#areaGrad)" />

              {/* Forecast Line */}
              <path 
                d={pathD} 
                fill="none" 
                stroke="url(#lineGrad)" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />

              {/* Interactive Dots */}
              {points.map((p, idx) => (
                <g key={idx}>
                  {/* Outer ring */}
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r="8" 
                    fill="transparent" 
                    stroke="transparent" 
                    strokeWidth="10"
                    onMouseEnter={() => setSelectedChartPoint(p)}
                    onMouseLeave={() => setSelectedChartPoint(null)}
                  />
                  {/* Glowing inner dot */}
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r={selectedChartPoint?.label === p.label ? "6" : "4"} 
                    fill={selectedChartPoint?.label === p.label ? "var(--text-primary)" : "var(--accent-teal)"} 
                    stroke="var(--bg-secondary)" 
                    strokeWidth="2.5"
                    style={{ transition: 'all 0.15s ease' }}
                  />
                </g>
              ))}

              {/* Month Labels */}
              {points.map((p, idx) => (
                <text 
                  key={idx} 
                  x={p.x} 
                  y={svgHeight - 10} 
                  fill="var(--text-muted)" 
                  fontSize="10" 
                  textAnchor="middle"
                >
                  {p.label}
                </text>
              ))}
            </svg>

            {/* Hover Tooltip Overlay */}
            {selectedChartPoint && (
              <div style={{
                position: 'absolute',
                top: `${selectedChartPoint.y - 65}px`,
                left: `${(selectedChartPoint.x / svgWidth) * 100}%`,
                transform: 'translateX(-50%)',
                background: 'rgba(26, 26, 36, 0.95)',
                border: '1px solid var(--accent-teal)',
                borderRadius: '6px',
                padding: '0.4rem 0.75rem',
                zIndex: 10,
                pointerEvents: 'none',
                boxShadow: 'var(--glow-teal)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                whiteSpace: 'nowrap'
              }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>{selectedChartPoint.label} (Index Value)</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 800 }}>₹{selectedChartPoint.price}k / sq.yd</span>
                <span style={{ fontSize: '0.7rem', color: selectedChartPoint.change.startsWith('+') ? 'var(--accent-emerald)' : selectedChartPoint.change.startsWith('-') ? 'var(--accent-rose)' : 'var(--text-secondary)', fontWeight: 600 }}>
                  {selectedChartPoint.change} growth
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Neighborhood comparison bar list */}
        <div className="col-4 glass-card">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Top Growth Centers</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>Highest average real-estate growth rates</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {neighborhoodData.map((n, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{n.name}</span>
                  <span style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>+{n.growth}% YoY</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ flex: 1, height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${(n.growth / 15) * 100}%`,
                      background: 'linear-gradient(to right, var(--accent-indigo), var(--accent-emerald))',
                      borderRadius: '3px'
                    }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', width: '45px', textAlign: 'right' }}>{n.volume}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Properties Feed */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Lifestyle Matched Properties</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Ranked based on commute, noise, and school indicators.</p>
          </div>
          <button 
            onClick={() => setActiveTab('matchmaker')}
            style={{ background: 'transparent', border: 'none', color: 'var(--accent-teal)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}
          >
            Adjust Preferences <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="properties-list">
          {properties.slice(0, 3).map((p) => (
            <div className="glass-card card-indigo" key={p.id} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '340px' }}>
              <div>
                {/* Photo Simulation */}
                <div style={{
                  height: '150px',
                  borderRadius: '10px',
                  position: 'relative',
                  marginBottom: '1rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  background: 'linear-gradient(135deg, #1e1b4b, #115e59)'
                }}>
                  <img 
                    src={`/${p.image}.png`} 
                    alt={p.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 2 }} className="badge badge-teal">
                    {p.match}% Match
                  </div>
                  <div style={{ position: 'absolute', bottom: '10px', left: '10px', zIndex: 2 }} className="badge badge-indigo">
                    {p.type}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{p.title}</h4>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 800, fontSize: '1.1rem' }}>{p.price}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.8rem' }}>{p.neighborhood}</p>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '0.8rem', marginBottom: '1rem' }}>
                  <div><strong>Beds:</strong> {p.bhk} BHK</div>
                  <div><strong>Area:</strong> {p.size}</div>
                  <div style={{ color: 'var(--accent-emerald)' }}><strong>Trend:</strong> {p.growth}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button 
                  className="btn btn-secondary" 
                  style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  onClick={() => setActiveTab('companion')}
                >
                  Ask AI About It
                </button>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-emerald)',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }} title="RERA audited & title clear">
                  <ShieldCheck size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
