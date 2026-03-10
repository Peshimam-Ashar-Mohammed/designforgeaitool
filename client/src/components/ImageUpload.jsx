import { useState, useRef } from "react";

export default function ImageUpload({ onFileSelect }) {
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef();

  function handleFile(file) {
    if (!file) return;
    onFileSelect(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave() {
    setDragActive(false);
  }

  function handleClear() {
    setPreview(null);
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div
      className={`image-upload ${dragActive ? "drag-active" : ""}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {preview ? (
        <div className="preview-container">
          <img src={preview} alt="Design preview" className="preview-img" />
          <button
            className="clear-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
          >
            ✕
          </button>
        </div>
      ) : (
        <div className="upload-placeholder">
          <span className="upload-icon">↑</span>
          <p>Drop your design here or click to upload</p>
          <span className="upload-hint">PNG, JPG, WEBP — max 10 MB</span>
        </div>
      )}
    </div>
  );
}
