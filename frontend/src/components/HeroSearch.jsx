import React from 'react';
import { Search, MapPin, Sun, Filter, RefreshCw, Flag, Mountain, Landmark, Award, Flame } from 'lucide-react';

export const HeroSearch = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedState, 
  setSelectedState, 
  selectedDeity, 
  setSelectedDeity,
  selectedCircuit,
  setSelectedCircuit,
  filterOptions,
  onResetFilters
}) => {
  // Complete list of all 28 Indian States & 8 Union Territories
  const allIndianStatesAndUTs = [
    'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 
    'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 
    'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 
    'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 
    'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const statesList = filterOptions?.states?.length > 0 
    ? Array.from(new Set([...filterOptions.states, ...allIndianStatesAndUTs])).sort()
    : allIndianStatesAndUTs;

  return (
    <div className="search-box">
      <div className="search-grid">
        {/* Search Input */}
        <div className="input-wrapper">
          <Search size={18} />
          <input 
            type="text"
            className="search-input"
            placeholder="Search temple name, city, history, deity..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* State Dropdown - ALL 28 Indian States & 8 UTs */}
        <div className="input-wrapper">
          <MapPin size={18} />
          <select 
            className="search-select"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            <option value="">All Indian States & UTs ({statesList.length})</option>
            {statesList.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>

        {/* Deity Dropdown */}
        <div className="input-wrapper">
          <Flame size={18} />
          <select 
            className="search-select"
            value={selectedDeity}
            onChange={(e) => setSelectedDeity(e.target.value)}
          >
            <option value="">All Deities</option>
            <option value="shiva">Lord Shiva (Shaivism)</option>
            <option value="vishnu">Lord Vishnu (Vaishnavism)</option>
            <option value="shakti">Goddess Shakti (Shaktism)</option>
            <option value="ganesha">Lord Ganesha</option>
            <option value="surya">Lord Surya</option>
            <option value="sai-baba">Shirdi Sai Baba</option>
          </select>
        </div>

        {/* Reset Button */}
        <button 
          className="btn btn-outline" 
          onClick={onResetFilters}
          style={{ height: '46px', padding: '0 1.25rem' }}
          title="Reset Filters"
        >
          <RefreshCw size={16} /> Reset
        </button>
      </div>

      {/* Circuit Filter Quick Tags */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem', flexWrap: 'wrap', fontSize: '0.85rem' }}>
        <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: '600' }}>
          <Filter size={14} color="var(--primary-gold)" /> Pilgrimage Circuits:
        </span>
        <button 
          className="badge badge-gold"
          style={{ background: selectedCircuit === '' ? 'var(--primary-gold)' : '#ffffff', color: selectedCircuit === '' ? '#ffffff' : 'var(--primary-gold)', cursor: 'pointer', border: '1px solid var(--glass-border)' }}
          onClick={() => setSelectedCircuit('')}
        >
          All Shrines
        </button>
        <button 
          className="badge badge-gold"
          style={{ background: selectedCircuit === '12 Jyotirlingas' ? 'var(--primary-gold)' : '#ffffff', color: selectedCircuit === '12 Jyotirlingas' ? '#ffffff' : 'var(--primary-gold)', cursor: 'pointer', border: '1px solid var(--glass-border)' }}
          onClick={() => setSelectedCircuit('12 Jyotirlingas')}
        >
          <Flame size={12} /> 12 Jyotirlingas
        </button>
        <button 
          className="badge badge-gold"
          style={{ background: selectedCircuit === 'Maha Char Dham Circuit' ? 'var(--primary-gold)' : '#ffffff', color: selectedCircuit === 'Maha Char Dham Circuit' ? '#ffffff' : 'var(--primary-gold)', cursor: 'pointer', border: '1px solid var(--glass-border)' }}
          onClick={() => setSelectedCircuit('Maha Char Dham Circuit')}
        >
          <Flag size={12} /> Maha Char Dham
        </button>
        <button 
          className="badge badge-gold"
          style={{ background: selectedCircuit === 'Himalayan Chota Char Dham' ? 'var(--primary-gold)' : '#ffffff', color: selectedCircuit === 'Himalayan Chota Char Dham' ? '#ffffff' : 'var(--primary-gold)', cursor: 'pointer', border: '1px solid var(--glass-border)' }}
          onClick={() => setSelectedCircuit('Himalayan Chota Char Dham')}
        >
          <Mountain size={12} /> Himalayan Char Dham
        </button>
        <button 
          className="badge badge-gold"
          style={{ background: selectedCircuit === 'Architectural Heritage Marvels' ? 'var(--primary-gold)' : '#ffffff', color: selectedCircuit === 'Architectural Heritage Marvels' ? '#ffffff' : 'var(--primary-gold)', cursor: 'pointer', border: '1px solid var(--glass-border)' }}
          onClick={() => setSelectedCircuit('Architectural Heritage Marvels')}
        >
          <Landmark size={12} /> UNESCO Heritage
        </button>
      </div>
    </div>
  );
};
