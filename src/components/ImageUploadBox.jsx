import { useRef } from 'react';
import { validateImageFile, createPreviewUrl } from '../utils/imageUtils';

export default function ImageUploadBox({
  label,
  hint,
  icon,
  previews,
  maxFiles,
  onAdd,
  onRemove,
}) {
  const inputRef = useRef(null);

  function handleFiles(files) {
    const valid = [];
    for (const file of files) {
      if (!validateImageFile(file)) {
        alert('Envie apenas imagens JPG, PNG ou WEBP');
        return;
      }
      valid.push(file);
    }
    const remaining = maxFiles - previews.length;
    const toAdd = valid.slice(0, remaining);
    for (const file of toAdd) {
      onAdd(file, createPreviewUrl(file));
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    handleFiles(Array.from(e.dataTransfer.files));
  }

  function handleChange(e) {
    handleFiles(Array.from(e.target.files));
    e.target.value = '';
  }

  const isFull = previews.length >= maxFiles;

  return (
    <div className="upload-section">
      <p className="upload-label">{label}</p>
      <div
        className={`upload-box ${isFull ? 'upload-box--full' : ''}`}
        onClick={() => !isFull && inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {previews.length === 0 ? (
          <div className="upload-placeholder">
            <span className="upload-icon">{icon}</span>
            <span className="upload-hint">{hint}</span>
            <span className="upload-cta">Toque para selecionar</span>
          </div>
        ) : (
          <div className="upload-previews">
            {previews.map((p, i) => (
              <div key={i} className="preview-thumb">
                <img src={p.url} alt={`Foto ${i + 1}`} />
                <button
                  className="preview-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(i);
                  }}
                  aria-label="Remover"
                >
                  ×
                </button>
              </div>
            ))}
            {!isFull && (
              <div
                className="preview-add"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
              >
                <span>+</span>
              </div>
            )}
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={maxFiles > 1}
        style={{ display: 'none' }}
        onChange={handleChange}
      />
    </div>
  );
}
