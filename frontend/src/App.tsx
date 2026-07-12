import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CustomerTable } from './components/CustomerTable';
import { LotTable } from './components/LotTable';

function App() {
  return (
      <BrowserRouter>
        <div>
          <nav style={{ padding: '10px', background: '#f0f0f0', display: 'flex', gap: '20px' }}>
            <Link to="/customers">Контрагенты</Link>
            <Link to="/lots">Лоты</Link>
          </nav>
          <Routes>
            <Route path="/customers" element={<CustomerTable />} />
            <Route path="/lots" element={<LotTable />} />
            <Route path="/" element={<CustomerTable />} />
          </Routes>
        </div>
      </BrowserRouter>
  );
}

export default App;