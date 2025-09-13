import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import Dashboard from './Dashboard';
import DashboardCard from './DashboardCard';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/')
      .then(res => setMessage(res.data))
      .catch(err => console.log('Error fetching from backend:', err));
  }, []);

  return ( 
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">wattUP</h1>
        <p className="text-lg text-gray-700">{message || 'Loading...'}</p>
      </header>
      <DashboardCard title="Données réelles vs prédites" icon={<span role="img" aria-label="chart">📊</span>}>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 24 }}>
          <div style={{ color: '#27ae60', fontWeight: 'bold', textAlign: 'center' }}>
            Précision moyenne<br />
            <span style={{ fontSize: '1.5rem' }}>0.0%</span> (XGBoost)
          </div>
          <div style={{ color: '#2980b9', fontWeight: 'bold', textAlign: 'center' }}>
            Écart moyen<br />
            <span style={{ fontSize: '1.5rem' }}>±4680.88 kWh</span> (XGBoost)
          </div>
        </div>
        {/* Graph section demo */}
        <div style={{ background: '#f8f9fa', borderRadius: 8, padding: 16, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ width: 16, height: 16, background: '#27ae60', borderRadius: '50%', display: 'inline-block', marginRight: 8 }}></span>
            <span style={{ marginRight: 16 }}>Consommation réelle</span>
            <span style={{ width: 16, height: 16, background: '#8f44fd', borderRadius: '50%', display: 'inline-block', marginRight: 8 }}></span>
            <span>Prédictions</span>
          </div>
          {/* You can place your Chart.js graph here */}
          <div style={{ height: 220, background: '#fff', borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>
            Graphique (Chart.js) ici
          </div>
        </div>
      </DashboardCard>
      <Dashboard />
    </div>
  );
}

export default App;