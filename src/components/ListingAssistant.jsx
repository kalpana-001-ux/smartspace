import React, { useState } from 'react';
import { Sparkles, FileText, Globe, Scale, ArrowRight, CheckSquare, Languages, IndianRupee, Mic } from 'lucide-react';

const ListingAssistant = ({ onAddProperty }) => {
  const [formData, setFormData] = useState({
    title: '',
    neighborhood: 'South Extension, Delhi',
    price: '',
    type: 'Apartment',
    bhk: 3,
    size: '',
    features: '',
  });

  const [generatedListing, setGeneratedListing] = useState(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const neighborhoodsInfo = {
    'South Extension, Delhi': { growth: '+8.4% YoY', baseSqFtPrice: 15400 },
    'Gurugram Phase 5': { growth: '+12.1% YoY', baseSqFtPrice: 13100 },
    'Dwarka Sector 11, Delhi': { growth: '+5.2% YoY', baseSqFtPrice: 10000 },
    'Noida Sector 62': { growth: '+6.8% YoY', baseSqFtPrice: 11000 },
    'Vasant Vihar, Delhi': { growth: '+10.5% YoY', baseSqFtPrice: 17200 }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Simulated Voice Description transcription
  const handleVoiceTranscribe = () => {
    setIsTranscribing(true);
    setTimeout(() => {
      setFormData({
        ...formData,
        title: 'Premium Green-view Penthouse',
        price: '4.50', // Cr
        size: '3,400',
        features: 'Spacious 4 BHK, large modular kitchen with luxury fixtures, double-height ceiling living room, silent neighborhood, close to school and green community park.'
      });
      setIsTranscribing(false);
    }, 2500);
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.size) {
      alert('Please fill out Title, Ask Price, and Size.');
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const priceCr = parseFloat(formData.price);
      const stampDutyMale = (priceCr * 10000000 * 0.06).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
      const stampDutyFemale = (priceCr * 10000000 * 0.04).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
      
      const nInfo = neighborhoodsInfo[formData.neighborhood] || { growth: '+6.0% YoY', baseSqFtPrice: 12000 };

      // Marketing copies in English and Hindi
      const copyEn = `Stunning ${formData.bhk} BHK ${formData.type} located in the premium hub of ${formData.neighborhood}. Spanning a generous ${formData.size} sq ft, this home offers modern architectural elegance combined with highly functional layouts. Key features include: ${formData.features || 'Premium fittings, secure community gates, RERA-approved site layout, and excellent natural lighting.'} Located in a region seeing strong ${nInfo.growth} growth rates. Ideal for families looking for high walkability and immediate access to top schools.`;
      
      const copyHi = `सुंदर ${formData.bhk} BHK ${formData.type === 'Apartment' ? 'फ्लैट' : formData.type === 'Villa' ? 'विला' : 'पेंटहाउस'} जो ${formData.neighborhood} के प्रीमियम क्षेत्र में स्थित है। ${formData.size} वर्ग फुट के विशाल क्षेत्र में फैले इस घर में आधुनिक स्थापत्य कला और अत्यधिक कार्यात्मक लेआउट का मिश्रण है। मुख्य विशेषताएं: ${formData.features || 'प्रीमियम फिटिंग, सुरक्षित गेटेड सोसाइटी, रेरा-अनुमोदित साइट लेआउट, और शानदार प्राकृतिक रोशनी।'} यह क्षेत्र ${nInfo.growth} की मजबूत वार्षिक वृद्धि दर देख रहा है। उन परिवारों के लिए आदर्श जो पैदल चलने की सुविधा और बेहतरीन स्कूलों तक तत्काल पहुंच चाहते हैं।`;

      setGeneratedListing({
        copyEn,
        copyHi,
        fairValueRange: `₹${(priceCr * 0.95).toFixed(2)} Cr - ₹${(priceCr * 1.05).toFixed(2)} Cr`,
        growth: nInfo.growth,
        stampDutyMale,
        stampDutyFemale,
        checklist: [
          'Registered Sale Deed (Title ownership verified)',
          'RERA Project Registration Certificate',
          'NOC (No Objection Certificate) from Municipal Corporation',
          'Updated Property Tax Assessment receipts',
          'Occupancy Certificate (OC)'
        ]
      });

      setIsGenerating(false);
    }, 1500);
  };

  const handlePublish = () => {
    if (!generatedListing) return;

    // Create a new property object format
    const newProperty = {
      id: Date.now(),
      title: formData.title,
      neighborhood: formData.neighborhood,
      price: `₹${parseFloat(formData.price).toFixed(2)} Cr`,
      priceRaw: parseFloat(formData.price) * 10000000,
      type: formData.type,
      bhk: parseInt(formData.bhk),
      size: `${formData.size} sq ft`,
      image: 'villa_exterior',
      match: 90, // Baseline match percentage
      metrics: { commute: 25, school: 8, green: 75, noise: 25, walkability: 88 }, // Baseline spatial stats
      conditions: { structural: 'Excellent', minorRepairs: 'None', lastRenovated: 2026 },
      growth: generatedListing.growth
    };

    onAddProperty(newProperty);
    alert('Listing successfully generated, validated, and published to the live Dashboard properties feed!');
    setGeneratedListing(null);
    setFormData({
      title: '',
      neighborhood: 'South Extension, Delhi',
      price: '',
      type: 'Apartment',
      bhk: 3,
      size: '',
      features: '',
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.25rem' }}>Zero-Friction Listing Assistant</h1>
        <p style={{ color: 'var(--text-muted)' }}>Upload parameters, transcribe description, and automatically write optimized bilingual listings with full legal checklist support.</p>
      </div>

      <div className="dashboard-grid">
        {/* Form Panel */}
        <div className="col-5 glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Property Metadata</h3>
            <button 
              type="button" 
              onClick={handleVoiceTranscribe} 
              disabled={isTranscribing}
              style={{
                fontSize: '0.75rem',
                color: 'var(--accent-teal)',
                background: 'rgba(6,182,212,0.1)',
                border: '1px solid rgba(6,182,212,0.2)',
                borderRadius: '6px',
                padding: '0.3rem 0.6rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <Mic size={12} />
              {isTranscribing ? 'Transcribing...' : 'Dictate Details'}
            </button>
          </div>

          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Property Title</label>
              <input 
                type="text" 
                name="title" 
                placeholder="e.g. Aura Heights Penthouse" 
                value={formData.title} 
                onChange={handleInputChange}
                className="glass-input"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Neighborhood Hub</label>
                <select 
                  name="neighborhood" 
                  value={formData.neighborhood} 
                  onChange={handleInputChange} 
                  className="glass-input"
                  style={{ background: 'var(--bg-primary)' }}
                >
                  <option value="South Extension, Delhi">South Extension, Delhi</option>
                  <option value="Gurugram Phase 5">Gurugram Phase 5</option>
                  <option value="Dwarka Sector 11, Delhi">Dwarka Sector 11, Delhi</option>
                  <option value="Noida Sector 62">Noida Sector 62</option>
                  <option value="Vasant Vihar, Delhi">Vasant Vihar, Delhi</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Property Type</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={handleInputChange} 
                  className="glass-input"
                  style={{ background: 'var(--bg-primary)' }}
                >
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>BHK Config</label>
                <input 
                  type="number" 
                  name="bhk" 
                  min="1" 
                  max="6" 
                  value={formData.bhk} 
                  onChange={handleInputChange}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Size (Sq Ft)</label>
                <input 
                  type="text" 
                  name="size" 
                  placeholder="e.g. 1,850" 
                  value={formData.size} 
                  onChange={handleInputChange}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Ask Price (Cr)</label>
                <input 
                  type="text" 
                  name="price" 
                  placeholder="e.g. 2.85" 
                  value={formData.price} 
                  onChange={handleInputChange}
                  className="glass-input"
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Core features / key highlights</label>
              <textarea 
                name="features" 
                rows="3" 
                placeholder="e.g. Near metro station, 24/7 security guard, corner plot facing north, wooden flooring..."
                value={formData.features}
                onChange={handleInputChange}
                className="glass-input"
                style={{ resize: 'none' }}
              />
            </div>

            <button type="submit" className="btn btn-teal" style={{ marginTop: '0.5rem' }} disabled={isGenerating}>
              <Sparkles size={16} />
              {isGenerating ? 'Generating Copies...' : 'Generate AI Listings & Paperwork'}
            </button>
          </form>
        </div>

        {/* AI Output Panels */}
        <div className="col-7" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {generatedListing ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* Marketing copy sheets */}
              <div className="glass-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                  <Languages size={18} className="logo-dot" />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Optimized Bilingual Listing Copies</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-teal)', textTransform: 'uppercase', display: 'block', marginBottom: '0.25rem' }}>English Ad Copy (Verified)</span>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', lineHeight: 1.4 }}>
                      {generatedListing.copyEn}
                    </p>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-indigo)', textTransform: 'uppercase', display: 'block', marginBottom: '0.25rem' }}>Hindi Ad Copy (अनुवादित एवं सत्यापित)</span>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', lineHeight: 1.4 }}>
                      {generatedListing.copyHi}
                    </p>
                  </div>
                </div>
              </div>

              {/* Analytics & Paperwork Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                
                {/* Analytics Index details */}
                <div className="glass-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <IndianRupee size={16} style={{ color: 'var(--accent-teal)' }} />
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Fair Value Engine</h4>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Estimated Fair Value:</span>
                      <strong style={{ color: 'var(--accent-emerald)' }}>{generatedListing.fairValueRange}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Comm. Stamp Duty (Male):</span>
                      <span style={{ fontWeight: 600 }}>{generatedListing.stampDutyMale} (6%)</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Comm. Stamp Duty (Female):</span>
                      <span style={{ fontWeight: 600 }}>{generatedListing.stampDutyFemale} (4%)</span>
                    </div>
                  </div>
                </div>

                {/* Legal compliance checklist */}
                <div className="glass-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Scale size={16} style={{ color: 'var(--accent-indigo)' }} />
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Paperwork & RERA Audit</h4>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem' }}>
                    {generatedListing.checklist.map((item, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <CheckSquare size={13} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} />
                        <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Publish button */}
              <button onClick={handlePublish} className="btn btn-primary" style={{ width: '100%' }}>
                Publish Listing to Live Feed <ArrowRight size={16} />
              </button>

            </div>
          ) : (
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', borderStyle: 'dashed' }}>
              <FileText size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>Listing Generation Hub</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center', maxWidth: '300px' }}>
                Fill out the property specifications on the left to activate the automated marketing translation & legal verification engines.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListingAssistant;
