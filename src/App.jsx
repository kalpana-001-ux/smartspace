import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import SpatialMatchmaker from './components/SpatialMatchmaker';
import AICompanion from './components/AICompanion';
import ListingAssistant from './components/ListingAssistant';
import { Home, Map, MessageSquare, Sparkles, Building, Info, Star } from 'lucide-react';
import './App.css';

// Mock listings database shared across the components to make the app feel alive and unified.
const initialProperties = [
  {
    id: 1,
    title: 'Aura Heights',
    neighborhood: 'South Extension, Delhi',
    price: '₹2.85 Cr',
    priceRaw: 28500000,
    type: 'Apartment',
    bhk: 3,
    size: '1,850 sq ft',
    image: 'kitchen_preview', // We will map this to mock graphics or visual representation
    match: 98,
    metrics: { commute: 15, school: 9, green: 80, noise: 20, walkability: 95 },
    conditions: { structural: 'Excellent', minorRepairs: 'None', lastRenovated: 2024 },
    growth: '+8.4% YoY'
  },
  {
    id: 2,
    title: 'The Green Oasis',
    neighborhood: 'Gurugram Phase 5',
    price: '₹4.20 Cr',
    priceRaw: 42000000,
    type: 'Penthouse',
    bhk: 4,
    size: '3,200 sq ft',
    image: 'living_room_preview',
    match: 94,
    metrics: { commute: 35, school: 8, green: 95, noise: 15, walkability: 85 },
    conditions: { structural: 'Excellent', minorRepairs: 'AC servicing needed', lastRenovated: 2025 },
    growth: '+12.1% YoY'
  },
  {
    id: 3,
    title: 'Navodaya Enclave',
    neighborhood: 'Dwarka Sector 11, Delhi',
    price: '₹1.10 Cr',
    priceRaw: 11000000,
    type: 'Apartment',
    bhk: 2,
    size: '1,100 sq ft',
    image: 'exterior_preview',
    match: 89,
    metrics: { commute: 45, school: 7, green: 65, noise: 30, walkability: 90 },
    conditions: { structural: 'Good', minorRepairs: 'Wall repainting needed', lastRenovated: 2021 },
    growth: '+5.2% YoY'
  },
  {
    id: 4,
    title: 'Skyline View Residence',
    neighborhood: 'Noida Sector 62',
    price: '₹1.65 Cr',
    priceRaw: 16500000,
    type: 'Apartment',
    bhk: 3,
    size: '1,500 sq ft',
    image: 'balcony_preview',
    match: 87,
    metrics: { commute: 25, school: 6, green: 50, noise: 40, walkability: 88 },
    conditions: { structural: 'Good', minorRepairs: 'Kitchen cabinet locks loose', lastRenovated: 2022 },
    growth: '+6.8% YoY'
  },
  {
    id: 5,
    title: 'Vasant Vihar Manor',
    neighborhood: 'Vasant Vihar, Delhi',
    price: '₹9.50 Cr',
    priceRaw: 95000000,
    type: 'Villa',
    bhk: 5,
    size: '5,500 sq ft',
    image: 'villa_exterior',
    match: 95,
    metrics: { commute: 20, school: 10, green: 85, noise: 10, walkability: 92 },
    conditions: { structural: 'Excellent', minorRepairs: 'None', lastRenovated: 2023 },
    growth: '+10.5% YoY'
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [properties, setProperties] = useState(initialProperties);
  const [spatialFilters, setSpatialFilters] = useState({
    commute: 30, // max mins
    school: 7,   // min rating out of 10
    green: 60,   // min %
    noise: 40,   // max db equivalent scale
    walkability: 75 // min index
  });

  const handleAddProperty = (newProp) => {
    setProperties([newProp, ...properties]);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo-container">
          <div className="logo-icon">
            <Building size={20} strokeWidth={2.5} />
          </div>
          <span className="logo-text">SmartSpace<span className="logo-dot">.ai</span></span>
        </div>
        
        <div className="nav-links">
          <button 
            className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Home size={16} />
            Dashboard
          </button>
          <button 
            className={`nav-button ${activeTab === 'matchmaker' ? 'active' : ''}`}
            onClick={() => setActiveTab('matchmaker')}
          >
            <Map size={16} />
            Spatial Matchmaker
          </button>
          <button 
            className={`nav-button ${activeTab === 'companion' ? 'active' : ''}`}
            onClick={() => setActiveTab('companion')}
          >
            <MessageSquare size={16} />
            AI Companion
          </button>
          <button 
            className={`nav-button ${activeTab === 'listing' ? 'active' : ''}`}
            onClick={() => setActiveTab('listing')}
          >
            <Sparkles size={16} />
            Listing Assistant
          </button>
        </div>
      </nav>

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard 
            properties={properties} 
            setActiveTab={setActiveTab} 
          />
        )}
        {activeTab === 'matchmaker' && (
          <SpatialMatchmaker 
            properties={properties} 
            filters={spatialFilters} 
            setFilters={setSpatialFilters} 
          />
        )}
        {activeTab === 'companion' && (
          <AICompanion 
            properties={properties} 
          />
        )}
        {activeTab === 'listing' && (
          <ListingAssistant 
            onAddProperty={handleAddProperty}
          />
        )}
      </main>
    </div>
  );
}

export default App;
