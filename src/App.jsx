import { useState } from 'react';
import Header from './components/Header';
import TabNav from './components/TabNav';
import ComposicaoTab from './tabs/ComposicaoTab';
import DivulgacaoTab from './tabs/DivulgacaoTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('composicao');

  return (
    <div className="app">
      <Header />
      <main className="main">
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="tab-panel">
          {activeTab === 'composicao' ? <ComposicaoTab /> : <DivulgacaoTab />}
        </div>
      </main>
      <footer className="footer">
        <p>Ciriana Decor &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
