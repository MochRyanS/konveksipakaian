import React, { useState, useRef } from 'react';
import './DesignUpload.css';

const DesignUpload: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        if (e.dataTransfer.files?.[0]) {
            const droppedFile = e.dataTransfer.files[0];
            setFile(droppedFile);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(droppedFile);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const removeFile = () => {
        setFile(null);
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="design-upload">
            <h4 className="upload-title">Upload Desain (Opsional)</h4>
            <p className="upload-subtitle">Upload file desain Anda untuk estimasi yang lebih akurat</p>

            {preview ? (
                <div className="upload-preview">
                    <img src={preview} alt="Preview desain" className="preview-image" />
                    <div className="preview-info">
                        <p className="file-name">{file?.name}</p>
                        <p className="file-size">{file ? `${(file.size / 1024).toFixed(2)} KB` : ''}</p>
                        <button className="btn btn-outline remove-btn" onClick={removeFile}>
                            Hapus File
                        </button>
                    </div>
                </div>
            ) : (
                <div
                    className="upload-area"
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                >
                    <div className="upload-icon">📁</div>
                    <p className="upload-text">Drag & drop file desain atau <span className="upload-link">klik untuk browse</span></p>
                    <p className="upload-hint">PNG, JPG, atau PDF (Maks. 10MB)</p>
                    <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        accept=".png,.jpg,.jpeg,.pdf"
                        style={{ display: 'none' }}
                    />
                </div>
            )}
        </div>
    );
};

export default DesignUpload;