import React, { useState, useEffect } from 'react';
import { Sliders, MapPin, School, Trees, Volume2, ShieldAlert, Navigation } from 'lucide-react';

const SpatialMatchmaker = ({ properties, filters, setFilters }) => {
  const [sortedProperties, setSortedProperties] = useState([]);
  const [activeZone, setActiveZone] = useState(null);

  // Math calculation for match scores based on lifestyle sliders
  const recalculateMatches = () => {
    const updated = properties.map((p) => {
      let penalties = 0;

      // Commute penalty (if property commute is longer than requested, penalize)
      if (p.metrics.commute > filters.commute) {
        penalties += (p.metrics.commute - filters.commute) / 60;
      }
      // School penalty (if school rating is lower than requested, penalize)
      if (p.metrics.school < filters.school) {
        penalties += (filters.school - p.metrics.school) / 10;
      }
      // Green Space penalty (if green space % is lower than requested, penalize)
      if (p.metrics.green < filters.green) {
        penalties += (filters.green - p.metrics.green) / 100;
      }
      // Noise penalty (if property noise is higher than requested tolerance, penalize)
      if (p.metrics.noise > filters.noise) {
        penalties += (p.metrics.noise - filters.noise) / 80;
      }
      // Walkability penalty (if walkability is lower than requested, penalize)
      if (p.metrics.walkability < filters.walkability) {
        penalties += (filters.walkability - p.metrics.walkability) / 100;
      }

      // Calculate score between 10% and 100%
      const matchScore = Math.max(10, Math.round((1 - penalties / 2.5) * 100));
      return { ...p, calculatedMatch: matchScore };
    });

    // Sort by calculated match score descending
    updated.sort((a, b) => b.calculatedMatch - a.calculatedMatch);
    setSortedProperties(updated);
  };

  useEffect(() => {
    recalculateMatches();
  }, [filters, properties]);

  const handleSliderChange = (key, val) => {
    setFilters({ ...filters, [key]: Number(val) });
  };

  // Mock geographic sectors of Delhi NCR with pre-mapped coordinates for heatmap representation
  const mapZones = [
    { id: 'zone-1', name: 'South Delhi (Vasant Vihar/South Ex)', x: 2, y: 3, baseGreen: 85, baseCommute: 15, baseSchool: 9, description: 'Green, wealthy residential hubs, highly walkable but expensive.' },
    { id: 'zone-2', name: 'Gurugram Sector 45/5', x: 4, y: 4, baseGreen: 90, baseCommute: 35, baseSchool: 8, description: 'Premium high-rises, gated complexes, massive commercial setups.' },
    { id: 'zone-3', name: 'Dwarka Sector 11/12', x: 1, y: 2, baseGreen: 65, baseCommute: 45, baseSchool: 7, description: 'Affordable, planned residential blocks with high Metro access.' },
    { id: 'zone-4', name: 'Noida Central (Sector 62/50)', x: 4, y: 2, baseGreen: 55, baseCommute: 25, baseSchool: 6, description: 'Fast developing IT hubs, multi-lane highways, upcoming airports.' },
    { id: 'zone-5', name: 'North Delhi (Civil Lines)', x: 2, y: 1, baseGreen: 70, baseCommute: 20, baseSchool: 7, description: 'Old heritage estates, dense spacing, rich historical elements.' },
    { id: 'zone-6', name: 'East Delhi (Mayur Vihar)', x: 3, y: 2, baseGreen: 50, baseCommute: 30, baseSchool: 6, description: 'Crowded and bustling, extremely connected, moderate budgets.' }
  ];

  // Helper to evaluate neighborhood match for map colors
  const calculateZoneMatchColor = (zone) => {
    let dev = 0;
    dev += Math.abs(zone.baseCommute - filters.commute) / 60;
    dev += Math.abs(zone.baseSchool - filters.school) / 10;
    dev += Math.abs(zone.baseGreen - filters.green) / 100;
    
    const zoneMatch = Math.max(10, Math.round((1 - dev / 1.5) * 100));
    
    if (zoneMatch > 80) return `rgba(16, 185, 129, ${0.15 + (zoneMatch - 80) / 30})`; // Green tone
    if (zoneMatch > 60) return `rgba(99, 102, 241, ${0.1 + (zoneMatch - 60) / 40})`; // Indigo tone
    return `rgba(244, 63, 94, 0.08)`; // Rose tone
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Module Title */}
      <div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.25rem' }}>Lifestyle-Aware Spatial Matchmaker</h1>
        <p style={{ color: 'var(--text-muted)' }}>Adjust your lifestyle variables. Our real-time spatial engine maps the city to match your daily footprint.</p>
      </div>

      <div className="dashboard-grid">
        {/* Sliders Console */}
        <div className="col-4 glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignSelf: 'start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <Sliders size={20} className="logo-dot" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Preferences Panel</h3>
          </div>

          {/* Slider 1: Commute */}
          <div className="slider-container">
            <div className="slider-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Navigation size={15} style={{ color: 'var(--text-muted)' }} />
                Max Commute Duration
              </span>
              <span className="slider-value">{filters.commute} mins</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="60" 
              value={filters.commute} 
              className="glass-slider"
              onChange={(e) => handleSliderChange('commute', e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>Strictly Local (10m)</span>
              <span>Regional (60m)</span>
            </div>
          </div>

          {/* Slider 2: School Rating */}
          <div className="slider-container">
            <div className="slider-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <School size={15} style={{ color: 'var(--text-muted)' }} />
                Academic Quality (Min)
              </span>
              <span className="slider-value">{filters.school}/10 Rating</span>
            </div>
            <input 
              type="range" 
              min="4" 
              max="10" 
              value={filters.school} 
              className="glass-slider slider-indigo"
              onChange={(e) => handleSliderChange('school', e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>Standard (4)</span>
              <span>Elite Academic (10)</span>
            </div>
          </div>

          {/* Slider 3: Green Space */}
          <div className="slider-container">
            <div className="slider-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Trees size={15} style={{ color: 'var(--text-muted)' }} />
                Green Cover & Canopy
              </span>
              <span className="slider-value">{filters.green}% Coverage</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="100" 
              value={filters.green} 
              className="glass-slider"
              onChange={(e) => handleSliderChange('green', e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>Urban dense (20%)</span>
              <span>Parklands (100%)</span>
            </div>
          </div>

          {/* Slider 4: Noise Tolerance */}
          <div className="slider-container">
            <div className="slider-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Volume2 size={15} style={{ color: 'var(--text-muted)' }} />
                Ambient Noise Floor
              </span>
              <span className="slider-value">{filters.noise} dB Max</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="70" 
              value={filters.noise} 
              className="glass-slider slider-indigo"
              onChange={(e) => handleSliderChange('noise', e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>Silent Zone (20dB)</span>
              <span>Urban Hub (70dB)</span>
            </div>
          </div>

          {/* Slider 5: Walkability */}
          <div className="slider-container">
            <div className="slider-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={15} style={{ color: 'var(--text-muted)' }} />
                Walkability Score
              </span>
              <span className="slider-value">Index {filters.walkability}</span>
            </div>
            <input 
              type="range" 
              min="40" 
              max="100" 
              value={filters.walkability} 
              className="glass-slider"
              onChange={(e) => handleSliderChange('walkability', e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>Car-dependent (40)</span>
              <span>Pedestrian Paradise (100)</span>
            </div>
          </div>
        </div>

        {/* Heat Map Grid and Detailed properties */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Map Simulation Panel */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Spatial Heat-Map (Delhi NCR Sector-Grid)</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>Hover over the sectors to see neighborhood profile matching ratings.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '10px', position: 'relative' }}>
              {/* Generate Grid with zones placed inside */}
              {Array.from({ length: 25 }).map((_, idx) => {
                const cellX = (idx % 5) + 1;
                const cellY = Math.floor(idx / 5) + 1;
                
                // Find if a zone sits in this coordinate
                const matchedZone = mapZones.find(z => z.x === cellX && z.y === cellY);

                if (matchedZone) {
                  const fitColor = calculateZoneMatchColor(matchedZone);
                  return (
                    <div 
                      key={idx}
                      onMouseEnter={() => setActiveZone(matchedZone)}
                      onMouseLeave={() => setActiveZone(null)}
                      style={{
                        height: '75px',
                        background: fitColor,
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '6px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        cursor: 'pointer',
                        padding: '0.25rem',
                        transition: 'var(--transition-smooth)',
                        boxShadow: activeZone?.id === matchedZone.id ? 'var(--glow-teal)' : 'none',
                        transform: activeZone?.id === matchedZone.id ? 'scale(1.05)' : 'none',
                        zIndex: activeZone?.id === matchedZone.id ? 2 : 1
                      }}
                    >
                      <MapPin size={14} style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }} />
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>
                        {matchedZone.name.split(' (')[0]}
                      </span>
                    </div>
                  );
                } else {
                  return (
                    <div 
                      key={idx} 
                      style={{
                        height: '75px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px dotted rgba(255, 255, 255, 0.03)',
                        borderRadius: '6px'
                      }}
                    />
                  );
                }
              })}

              {/* Hover Sector Card overlay inside map */}
              {activeZone && (
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  right: '10px',
                  background: 'rgba(18, 18, 24, 0.95)',
                  border: '1px solid var(--accent-indigo)',
                  boxShadow: 'var(--glow-indigo)',
                  borderRadius: '8px',
                  padding: '0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem',
                  zIndex: 20,
                  animation: 'slideIn 0.2s ease-out'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{activeZone.name}</h4>
                    <div className="badge badge-teal" style={{ fontSize: '0.65rem' }}>COMMUNITY NODE</div>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{activeZone.description}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    <span>Commute: ~{activeZone.baseCommute}m</span>
                    <span>School Quality: {activeZone.baseSchool}/10</span>
                    <span>Greenery: {activeZone.baseGreen}%</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sorted Matches List */}
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1rem' }}>Ranked Properties by Spatial Alignment</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {sortedProperties.map((p, idx) => (
                <div 
                  key={p.id} 
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1.5rem', 
                    flexWrap: 'wrap',
                    borderColor: idx === 0 ? 'rgba(6, 182, 212, 0.4)' : 'var(--border-color)',
                    boxShadow: idx === 0 ? 'var(--glow-teal)' : 'none'
                  }}
                >
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '10px',
                    background: idx === 0 ? 'linear-gradient(135deg, var(--accent-indigo), var(--accent-teal))' : 'var(--bg-tertiary)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{p.calculatedMatch}%</span>
                    <span style={{ fontSize: '0.55rem', fontWeight: 600, uppercase: 'true' }}>Match</span>
                  </div>

                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{p.title}</h4>
                      {idx === 0 && <span className="badge badge-teal" style={{ fontSize: '0.65rem' }}>Optimal Pick</span>}
                      <span className="badge badge-indigo" style={{ fontSize: '0.65rem' }}>{p.type}</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.15rem' }}>{p.neighborhood}</p>
                  </div>

                  {/* Metrics grid preview */}
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', fontSize: '0.75rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Commute</span>
                      <span style={{ fontWeight: 600, color: p.metrics.commute <= filters.commute ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                        {p.metrics.commute} mins
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', fontSize: '0.75rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Schools</span>
                      <span style={{ fontWeight: 600, color: p.metrics.school >= filters.school ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                        {p.metrics.school}/10
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', fontSize: '0.75rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Canopy</span>
                      <span style={{ fontWeight: 600, color: p.metrics.green >= filters.green ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                        {p.metrics.green}%
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', fontSize: '0.75rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Walkability</span>
                      <span style={{ fontWeight: 600, color: p.metrics.walkability >= filters.walkability ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                        {p.metrics.walkability}
                      </span>
                    </div>
                  </div>

                  <div style={{ minWidth: '110px', textAlign: 'right' }}>
                    <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{p.price}</span>
                    <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{p.size}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpatialMatchmaker;
