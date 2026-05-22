export default function TabNav({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav">
      <button
        className={`tab-btn ${activeTab === 'composicao' ? 'tab-btn--active' : ''}`}
        onClick={() => onTabChange('composicao')}
      >
        <span className="tab-icon">🏠</span>
        Composição para Cliente
      </button>
      <button
        className={`tab-btn ${activeTab === 'divulgacao' ? 'tab-btn--active' : ''}`}
        onClick={() => onTabChange('divulgacao')}
      >
        <span className="tab-icon">📸</span>
        Foto de Divulgação
      </button>
    </nav>
  );
}
