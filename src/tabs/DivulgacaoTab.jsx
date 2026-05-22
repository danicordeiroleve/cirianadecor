import { useState } from 'react';
import ImageUploadBox from '../components/ImageUploadBox';
import { generateProductPhoto } from '../services/openai';
import { createPreviewUrl } from '../utils/imageUtils';

export default function DivulgacaoTab() {
  const [productPhoto, setProductPhoto] = useState(null);
  const [style, setStyle] = useState('site');
  const [description, setDescription] = useState('');
  const [phase, setPhase] = useState('upload');
  const [resultBase64, setResultBase64] = useState(null);
  const [error, setError] = useState(null);

  // Keep last used file + params for "gerar outra versão"
  const [lastFile, setLastFile] = useState(null);
  const [lastStyle, setLastStyle] = useState('site');
  const [lastDescription, setLastDescription] = useState('');

  function handleProductAdd(file, url) {
    setProductPhoto({ file, url });
  }

  function handleProductRemove() {
    if (productPhoto?.url) URL.revokeObjectURL(productPhoto.url);
    setProductPhoto(null);
  }

  async function handleGenerate() {
    setError(null);
    setPhase('loading');
    const file = productPhoto.file;
    setLastFile(file);
    setLastStyle(style);
    setLastDescription(description);
    try {
      const b64 = await generateProductPhoto(file, style, description);
      setResultBase64(b64);
      setPhase('result');
    } catch (err) {
      setError(err.message);
      setPhase('upload');
    }
  }

  async function handleRegenerate() {
    setError(null);
    setPhase('loading');
    try {
      const b64 = await generateProductPhoto(lastFile, lastStyle, lastDescription);
      setResultBase64(b64);
      setPhase('result');
    } catch (err) {
      setError(err.message);
      setPhase('result');
    }
  }

  function handleReset() {
    if (productPhoto?.url) URL.revokeObjectURL(productPhoto.url);
    setProductPhoto(null);
    setDescription('');
    setStyle('site');
    setResultBase64(null);
    setError(null);
    setLastFile(null);
    setPhase('upload');
  }

  function handleDownload() {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${resultBase64}`;
    link.download = `ciriana-foto-${lastStyle}.png`;
    link.click();
  }

  if (phase === 'loading') {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p className="loading-text">Gerando sua foto profissional...</p>
        <p className="loading-sub">isso pode levar alguns segundos</p>
      </div>
    );
  }

  if (phase === 'result' && resultBase64) {
    return (
      <div className="result-screen">
        <h2 className="result-title">
          {lastStyle === 'site' ? 'Foto para o Site' : 'Foto para o Instagram'}
        </h2>
        <div className="result-image-wrap">
          <img
            src={`data:image/png;base64,${resultBase64}`}
            alt="Foto gerada"
            className="result-image"
          />
        </div>

        {error && <div className="error-banner">{error}</div>}

        <button className="btn btn--outline" onClick={handleDownload}>
          <DownloadIcon /> Baixar Foto
        </button>
        <button className="btn btn--secondary" onClick={handleRegenerate}>
          <RefreshIcon /> Gerar outra versão
        </button>
        <button className="btn btn--ghost" onClick={handleReset}>
          Nova Foto
        </button>
      </div>
    );
  }

  return (
    <div className="tab-content">
      <p className="tab-subtitle">Crie fotos profissionais dos produtos da loja</p>

      {error && <div className="error-banner">{error}</div>}

      <ImageUploadBox
        label="Foto do Produto"
        hint="Tire uma foto do produto em qualquer ângulo"
        icon="🛍️"
        previews={productPhoto ? [productPhoto] : []}
        maxFiles={1}
        onAdd={handleProductAdd}
        onRemove={handleProductRemove}
      />

      <div className="upload-section">
        <p className="upload-label">Estilo da Foto</p>
        <div className="style-selector">
          <button
            className={`style-btn ${style === 'site' ? 'style-btn--active' : ''}`}
            onClick={() => setStyle('site')}
          >
            <span className="style-icon">🖥️</span>
            <span className="style-name">Para o Site</span>
            <span className="style-desc">Fundo neutro, estilo e-commerce</span>
          </button>
          <button
            className={`style-btn ${style === 'instagram' ? 'style-btn--active' : ''}`}
            onClick={() => setStyle('instagram')}
          >
            <span className="style-icon">📱</span>
            <span className="style-name">Para o Instagram</span>
            <span className="style-desc">Ambiente decorado, estilo editorial</span>
          </button>
        </div>
      </div>

      <div className="upload-section">
        <p className="upload-label">
          Descreva o produto{' '}
          <span className="label-optional">(opcional)</span>
        </p>
        <textarea
          className="description-input"
          placeholder="Ex: Tapete bege redondo 1,5m, fio de algodão"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <button
        className="btn btn--primary btn--full"
        disabled={productPhoto === null}
        onClick={handleGenerate}
      >
        Gerar Foto
      </button>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  );
}
