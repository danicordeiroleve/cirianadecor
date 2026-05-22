import { useState } from 'react';
import ImageUploadBox from '../components/ImageUploadBox';
import { generateCompositionImage, generateWhatsAppMessage } from '../services/openai';

export default function ComposicaoTab() {
  const [envPhoto, setEnvPhoto] = useState(null);
  const [productPhotos, setProductPhotos] = useState([]);
  const [phase, setPhase] = useState('upload');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const canGenerate = envPhoto !== null && productPhotos.length > 0;

  function handleEnvAdd(file, url) {
    setEnvPhoto({ file, url });
  }

  function handleEnvRemove() {
    if (envPhoto?.url) URL.revokeObjectURL(envPhoto.url);
    setEnvPhoto(null);
  }

  function handleProductAdd(file, url) {
    setProductPhotos((prev) => [...prev, { file, url }]);
  }

  function handleProductRemove(index) {
    setProductPhotos((prev) => {
      const next = [...prev];
      if (next[index]?.url) URL.revokeObjectURL(next[index].url);
      next.splice(index, 1);
      return next;
    });
  }

  async function handleGenerate() {
    setError(null);
    setPhase('loading');
    try {
      const files = productPhotos.map((p) => p.file);
      const [imageBase64, message] = await Promise.all([
        generateCompositionImage(envPhoto.file, files),
        generateWhatsAppMessage(envPhoto.file, files),
      ]);
      setResult({ imageBase64, message });
      setPhase('result');
    } catch (err) {
      setError(err.message);
      setPhase('upload');
    }
  }

  function handleReset() {
    if (envPhoto?.url) URL.revokeObjectURL(envPhoto.url);
    productPhotos.forEach((p) => URL.revokeObjectURL(p.url));
    setEnvPhoto(null);
    setProductPhotos([]);
    setResult(null);
    setError(null);
    setCopied(false);
    setPhase('upload');
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  }

  function handleDownload() {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${result.imageBase64}`;
    link.download = 'ciriana-composicao.png';
    link.click();
  }

  if (phase === 'loading') {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p className="loading-text">Criando sua composição...</p>
        <p className="loading-sub">isso pode levar alguns segundos</p>
      </div>
    );
  }

  if (phase === 'result' && result) {
    return (
      <div className="result-screen">
        <h2 className="result-title">Composição Criada!</h2>
        <div className="result-image-wrap">
          <img
            src={`data:image/png;base64,${result.imageBase64}`}
            alt="Composição gerada"
            className="result-image"
          />
        </div>
        <button className="btn btn--outline" onClick={handleDownload}>
          <DownloadIcon /> Baixar Imagem
        </button>

        <div className="message-box">
          <p className="message-box-label">Mensagem para WhatsApp</p>
          <p className="message-text">{result.message}</p>
        </div>
        <button
          className={`btn ${copied ? 'btn--success' : 'btn--primary'}`}
          onClick={handleCopy}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Copiado!' : 'Copiar Mensagem'}
        </button>

        <button className="btn btn--ghost" onClick={handleReset}>
          Nova Composição
        </button>
      </div>
    );
  }

  return (
    <div className="tab-content">
      <p className="tab-subtitle">Monte a composição perfeita para sua cliente</p>

      {error && <div className="error-banner">{error}</div>}

      <ImageUploadBox
        label="Foto do Ambiente da Cliente"
        hint="Fotografe a sala, quarto ou espaço que a cliente quer decorar"
        icon="🏠"
        previews={envPhoto ? [envPhoto] : []}
        maxFiles={1}
        onAdd={handleEnvAdd}
        onRemove={handleEnvRemove}
      />

      <ImageUploadBox
        label="Produtos da Loja (até 6 fotos)"
        hint="Fotografe os produtos que deseja mostrar na composição"
        icon="🛋️"
        previews={productPhotos}
        maxFiles={6}
        onAdd={handleProductAdd}
        onRemove={handleProductRemove}
      />

      <button
        className="btn btn--primary btn--full"
        disabled={!canGenerate}
        onClick={handleGenerate}
      >
        Gerar Composição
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

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
