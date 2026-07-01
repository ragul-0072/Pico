import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import QRCode from 'qrcode';
import axios from 'axios';
import styles from './QrGenerator.module.css';

function QrGenerator() {
  const [inputType, setInputType] = useState('text');
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [logo, setLogo] = useState(null);
  const [qrCodeUrl, setQrCodeUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const canvasRef = useRef(null);

  const drawLogoAndGenerateUrl = (canvas, logoImage) => {
    const ctx = canvas.getContext('2d');
    const canvasSize = canvas.width;
    const logoSize = canvasSize * 0.25;
    const logoX = (canvasSize - logoSize) / 2;
    const logoY = (canvasSize - logoSize) / 2;
    ctx.fillStyle = '#FFFFFF';
    const padding = 5;
    ctx.fillRect(
      logoX - padding,
      logoY - padding,
      logoSize + (padding * 2),
      logoSize + (padding * 2)
    );
    ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
    const url = canvas.toDataURL("image/png");
    setQrCodeUrl(url);
    setIsLoading(false);
  };

  const generateQrCode = (data) => {
    const canvas = canvasRef.current;
    QRCode.toCanvas(canvas, data, { width: 256, margin: 2 }, (error) => {
      if (error) {
        console.error(error);
        alert("Could not generate QR code.");
        setIsLoading(false);
        return;
      }
      if (logo) {
        const reader = new FileReader();
        reader.onload = () => {
          const logoImage = new Image();
          logoImage.onload = () => {
            drawLogoAndGenerateUrl(canvas, logoImage);
          };
          logoImage.src = reader.result;
        };
        reader.readAsDataURL(logo);
      } else {
        const url = canvas.toDataURL("image/png");
        setQrCodeUrl(url);
        setIsLoading(false);
      }
    });
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!text) {
      alert("Please enter text or a link.");
      return;
    }
    setIsLoading(true);
    setQrCodeUrl(null);
    generateQrCode(text);
  };

  const handleImageSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please select an image file.");
      return;
    }
    setIsLoading(true);
    setQrCodeUrl(null);
    const formData = new FormData();
    formData.append('file', imageFile);
    try {
      const response = await axios.post('http://127.0.0.1:5000/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const imageUrl = response.data.url;
      generateQrCode(imageUrl);
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file. Make sure the server is running.');
      setIsLoading(false);
    }
  };

  const handleTextChange = (e) => {
    setText(e.target.value);
    setQrCodeUrl(null);
  }

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
    setQrCodeUrl(null);
  };
  
  const handleLogoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setLogo(e.target.files[0]);
    } else {
      setLogo(null);
    }
    setQrCodeUrl(null);
  };

  const handleDownload = () => {
    if (!qrCodeUrl) return;
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = 'pico-qrcode.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} ${styles.form}`}>
        <div className={styles.tabWrapper}>
          <button
            className={`${styles.tabButton} ${inputType === 'text' ? styles.tabButtonActive : ''}`}
            onClick={() => setInputType('text')}
          >
            Text or Link
          </button>
          <button
            className={`${styles.tabButton} ${inputType === 'image' ? styles.tabButtonActive : ''}`}
            onClick={() => setInputType('image')}
          >
            Image
          </button>
        </div>

        {inputType === 'text' && (
          <form className={styles.formContent} onSubmit={handleTextSubmit}>
            <div>
              <label htmlFor="data" className={styles.formLabel}>
                Enter your text or link
              </label>
              <input
                type="text"
                id="data"
                placeholder="e.g., https://www.google.com"
                value={text} 
                onChange={handleTextChange} 
                required
              />
            </div>
            
            <div>
              <label htmlFor="logo-text" className={styles.formLabel}>
                Embed Logo (optional)
              </label>
              <input
                type="file"
                id="logo-text"
                accept="image/png, image/jpeg"
                onChange={handleLogoChange}
              />
            </div>

            <button type="submit" className={styles.generateButton} disabled={isLoading}>
              {isLoading ? 'Generating...' : 'Generate QR Code'}
            </button>
          </form>
        )}

        {inputType === 'image' && (
          <form className={styles.formContent} onSubmit={handleImageSubmit}>
            <div>
              <label htmlFor="image" className={styles.formLabel}>
                Upload your image
              </label>
              <input
                type="file"
                id="image"
                accept="image/png, image/jpeg"
                onChange={handleImageChange}
                required
              />
            </div>

            <div>
              <label htmlFor="logo-image" className={styles.formLabel}>
                Embed Logo (optional)
              </label>
              <input
                type="file"
                id="logo-image"
                accept="image/png, image/jpeg"
                onChange={handleLogoChange}
              />
            </div>

            <button type="submit" className={styles.generateButton} disabled={isLoading}>
              {isLoading ? 'Uploading...' : 'Upload & Generate'}
            </button>
          </form>
        )}
      </div>

      
      <div className={`${styles.card} ${styles.preview}`}>
        
        
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="spinner"
              className={styles.spinnerWrapper}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <div className={styles.spinner}></div>
            </motion.div>
          ) : qrCodeUrl ? (
           
            <motion.img
              key="qr-image"
              src={qrCodeUrl}
              alt="Generated QR Code"
              className={styles.qrImage}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            />
          ) : (
            
            <motion.div
              key="placeholder"
              className={styles.qrPlaceholder}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <span>QR Code Preview</span>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          disabled={!qrCodeUrl || isLoading}
          onClick={handleDownload}
          className={`${styles.button} ${styles.downloadButton}`}
        >
          Download as PNG
        </button>
      </div>
      
      <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
    </div>
  );
}

export default QrGenerator;