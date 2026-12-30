import React from 'react';
import ReactDOM from 'react-dom/client';
import { InvestorDeck } from './InvestorDeck';
import './deck.css';

ReactDOM.createRoot(document.getElementById('deck-root')!).render(
  <React.StrictMode>
    <InvestorDeck />
  </React.StrictMode>
);
