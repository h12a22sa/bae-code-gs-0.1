document.addEventListener('DOMContentLoaded', function() {
    // Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });

    // Generator Type Switching
    const typeBtns = document.querySelectorAll('.type-btn');
    const generatorContainers = document.querySelectorAll('.generator-container');
    
    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            typeBtns.forEach(btn => btn.classList.remove('active'));
            generatorContainers.forEach(container => container.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const type = btn.getAttribute('data-type');
            document.getElementById(`${type}-generator`).classList.add('active');
        });
    });

    // QR Code Generator
    const qrContent = document.getElementById('qr-content');
    const qrSize = document.getElementById('qr-size');
    const qrColor = document.getElementById('qr-color');
    const qrBg = document.getElementById('qr-bg');
    const generateQrBtn = document.getElementById('generate-qr-btn');
    const qrCanvas = document.getElementById('qr-canvas');
    const qrPlaceholder = document.getElementById('qr-placeholder');
    const downloadQrPng = document.getElementById('download-qr-png');
    const downloadQrSvg = document.getElementById('download-qr-svg');

    generateQrBtn.addEventListener('click', generateQRCode);

    function generateQRCode() {
        const content = qrContent.value.trim();
        const size = parseInt(qrSize.value);
        const color = qrColor.value.substring(1); // Remove # from color
        const bgColor = qrBg.value.substring(1); // Remove # from color
        
        if (!content) {
            alert('Please enter content to generate QR code');
            return;
        }
        
        QRCode.toCanvas(qrCanvas, content, {
            width: size,
            color: {
                dark: `#${color}`,
                light: `#${bgColor}`
            }
        }, function(error) {
            if (error) {
                console.error(error);
                alert('Error generating QR code');
            } else {
                qrPlaceholder.style.display = 'none';
                qrCanvas.style.display = 'block';
                downloadQrPng.disabled = false;
                downloadQrSvg.disabled = false;
                
                // Generate SVG for download
                QRCode.toString(content, {
                    type: 'svg',
                    width: size,
                    color: {
                        dark: `#${color}`,
                        light: `#${bgColor}`
                    }
                }, function(err, svg) {
                    if (err) throw err;
                    downloadQrSvg.setAttribute('data-svg', svg);
                });
            }
        });
    }

    downloadQrPng.addEventListener('click', function() {
        const link = document.createElement('a');
        link.download = 'qr-code.png';
        link.href = qrCanvas.toDataURL('image/png');
        link.click();
    });

    downloadQrSvg.addEventListener('click', function() {
        const svg = downloadQrSvg.getAttribute('data-svg');
        const blob = new Blob([svg], {type: 'image/svg+xml'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'qr-code.svg';
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    });

    // Barcode Generator
    const barcodeContent = document.getElementById('barcode-content');
    const barcodeType = document.getElementById('barcode-type');
    const barcodeWidth = document.getElementById('barcode-width');
    const barcodeHeight = document.getElementById('barcode-height');
    const widthValue = document.getElementById('width-value');
    const heightValue = document.getElementById('height-value');
    const barcodeColor = document.getElementById('barcode-color');
    const barcodeBg = document.getElementById('barcode-bg');
    const generateBarcodeBtn = document.getElementById('generate-barcode-btn');
    const barcodeCanvas = document.getElementById('barcode-canvas');
    const barcodePlaceholder = document.getElementById('barcode-placeholder');
    const downloadBarcodePng = document.getElementById('download-barcode-png');
    const downloadBarcodeJpg = document.getElementById('download-barcode-jpg');

    // Update width and height values in real-time
    barcodeWidth.addEventListener('input', function() {
        widthValue.textContent = this.value;
    });

    barcodeHeight.addEventListener('input', function() {
        heightValue.textContent = this.value;
    });

    generateBarcodeBtn.addEventListener('click', generateBarcode);

    function generateBarcode() {
        const content = barcodeContent.value.trim();
        const type = barcodeType.value;
        const lineWidth = parseFloat(barcodeWidth.value);
        const height = parseInt(barcodeHeight.value);
        const color = barcodeColor.value;
        const bgColor = barcodeBg.value;
        
        if (!content) {
            alert('Please enter content to generate barcode');
            return;
        }

        try {
            JsBarcode(barcodeCanvas, content, {
                format: type,
                width: lineWidth,
                height: height,
                displayValue: true,
                fontOptions: 'bold',
                fontSize: 16,
                lineColor: color,
                background: bgColor,
                margin: 10
            });
            
            barcodePlaceholder.style.display = 'none';
            barcodeCanvas.style.display = 'block';
            downloadBarcodePng.disabled = false;
            downloadBarcodeJpg.disabled = false;
        } catch (error) {
            console.error(error);
            alert('Error generating barcode. Please check your input and try again.');
        }
    }

    downloadBarcodePng.addEventListener('click', function() {
        const link = document.createElement('a');
        link.download = 'barcode.png';
        link.href = barcodeCanvas.toDataURL('image/png');
        link.click();
    });

    downloadBarcodeJpg.addEventListener('click', function() {
        const link = document.createElement('a');
        link.download = 'barcode.jpg';
        link.href = barcodeCanvas.toDataURL('image/jpeg');
        link.click();
    });

    // QR Code & Barcode Scanner
    const video = document.getElementById('video');
    const startButton = document.getElementById('startButton');
    const stopButton = document.getElementById('stopButton');
    const copyButton = document.getElementById('copyButton');
    const clearButton = document.getElementById('clearButton');
    const openUrlButton = document.getElementById('openUrl');
    const resultContainer = document.getElementById('resultContainer');
    const scanType = document.getElementById('scanType');
    const codeTypeBadge = document.getElementById('codeTypeBadge');
    const urlAction = document.getElementById('urlAction');
    const historyList = document.getElementById('historyList');
    const loadingIndicator = document.querySelector('.loading');

    // Variables
    let stream = null;
    let scanning = false;
    let scanHistory = JSON.parse(localStorage.getItem('codeScanHistory')) || [];

    // Initialize
    renderHistory();

    // Event Listeners
    startButton.addEventListener('click', startScanning);
    stopButton.addEventListener('click', stopScanning);
    copyButton.addEventListener('click', copyResult);
    clearButton.addEventListener('click', clearResult);
    openUrlButton.addEventListener('click', openUrl);

    // Functions
    async function startScanning() {
        try {
            loadingIndicator.classList.remove('hidden');
            startButton.disabled = true;
            
            stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" },
                audio: false
            });
            
            video.srcObject = stream;
            await video.play();
            
            loadingIndicator.classList.add('hidden');
            stopButton.disabled = false;
            scanning = true;
            
            // Initialize Quagga for barcode scanning
            Quagga.init({
                inputStream: {
                    name: "Live",
                    type: "LiveStream",
                    target: video,
                    constraints: {
                        width: 640,
                        height: 480,
                        facingMode: "environment"
                    },
                },
                decoder: {
                    readers: [
                        "code_128_reader",
                        "ean_reader",
                        "ean_8_reader",
                        "code_39_reader",
                        "code_39_vin_reader",
                        "codabar_reader",
                        "upc_reader",
                        "upc_e_reader",
                        "i2of5_reader"
                    ]
                }
            }, function(err) {
                if (err) {
                    console.error("Quagga initialization error:", err);
                    // Fall back to QR code only scanning
                    requestAnimationFrame(tick);
                    return;
                }
                console.log("Quagga initialization finished");
                Quagga.start();
            });
            
            Quagga.onDetected(function(result) {
                const code = result.codeResult.code;
                showResult({
                    type: 'success',
                    content: code,
                    codeType: 'Barcode'
                });
                stopScanning();
            });
            
            // Also run QR code scanner in parallel
            requestAnimationFrame(tick);
        } catch (err) {
            console.error("Error starting scan:", err);
            loadingIndicator.classList.add('hidden');
            startButton.disabled = false;
            
            showResult({
                type: 'error',
                content: 'Could not access camera. Please ensure you have granted camera permissions.'
            });
        }
    }

    function stopScanning() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        
        if (Quagga) {
            Quagga.stop();
        }
        
        scanning = false;
        startButton.disabled = false;
        stopButton.disabled = true;
    }

    function tick() {
        if (!scanning) return;
        
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);
            
            if (code) {
                showResult({
                    type: 'success',
                    content: code.data,
                    codeType: 'QR Code'
                });
                stopScanning();
            }
        }
        
        requestAnimationFrame(tick);
    }

    function showResult(result) {
        resultContainer.classList.remove('empty', 'success', 'error');
        resultContainer.classList.add(result.type);
        
        const resultText = document.createElement('div');
        resultText.id = 'resultText';
        
        if (result.type === 'success') {
            resultText.textContent = result.content;
            
            // Show code type
            if (result.codeType) {
                scanType.classList.remove('hidden');
                codeTypeBadge.textContent = result.codeType;
            }
            
            // Check if it's a URL
            if (isValidUrl(result.content)) {
                urlAction.classList.remove('hidden');
            } else {
                urlAction.classList.add('hidden');
            }
            
            // Add to history
            addToHistory(result.content, result.codeType);
        } else {
            resultText.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${result.content}`;
            scanType.classList.add('hidden');
            urlAction.classList.add('hidden');
        }
        
        // Clear previous result if any
        const existingResult = document.getElementById('resultText');
        if (existingResult) {
            resultContainer.removeChild(existingResult);
        }
        
        resultContainer.appendChild(resultText);
        resultContainer.innerHTML += '<div class="scan-type"><i class="fas fa-check-circle"></i> Scan complete</div>';
        
        copyButton.disabled = false;
        clearButton.disabled = false;
    }

    function copyResult() {
        const resultText = document.getElementById('resultText');
        if (resultText) {
            navigator.clipboard.writeText(resultText.textContent)
                .then(() => {
                    const originalText = copyButton.innerHTML;
                    copyButton.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    setTimeout(() => {
                        copyButton.innerHTML = originalText;
                    }, 2000);
                })
                .catch(err => {
                    console.error('Failed to copy:', err);
                });
        }
    }

    function clearResult() {
        resultContainer.classList.remove('success', 'error');
        resultContainer.classList.add('empty');
        resultContainer.innerHTML = `
            <i class="fas fa-barcode" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
            <p>Scan result will appear here</p>
        `;
        scanType.classList.add('hidden');
        urlAction.classList.add('hidden');
        copyButton.disabled = true;
        clearButton.disabled = true;
    }

    function openUrl() {
        const resultText = document.getElementById('resultText');
        if (resultText && isValidUrl(resultText.textContent)) {
            window.open(resultText.textContent, '_blank');
        }
    }

    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    function addToHistory(content, codeType) {
        const scanItem = {
            content: content,
            timestamp: new Date().toISOString(),
            type: isValidUrl(content) ? 'url' : 'text',
            codeType: codeType || 'QR Code'
        };
        
        scanHistory.unshift(scanItem);
        if (scanHistory.length > 10) {
            scanHistory = scanHistory.slice(0, 10);
        }
        
        localStorage.setItem('codeScanHistory', JSON.stringify(scanHistory));
        renderHistory();
    }

    function renderHistory() {
        historyList.innerHTML = '';
        
        if (scanHistory.length === 0) {
            historyList.innerHTML = '<p style="color: #999; text-align: center;">No scan history yet</p>';
            return;
        }
        
        scanHistory.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            
            const content = document.createElement('div');
            content.className = 'history-content';
            content.textContent = item.content;
            
            const time = document.createElement('div');
            time.className = 'history-time';
            time.textContent = formatTime(item.timestamp);
            
            const typeBadge = document.createElement('span');
            typeBadge.className = 'history-type';
            typeBadge.textContent = item.codeType;
            typeBadge.style.marginRight = '10px';
            typeBadge.style.fontSize = '0.7rem';
            typeBadge.style.padding = '2px 6px';
            typeBadge.style.borderRadius = '4px';
            typeBadge.style.backgroundColor = item.codeType === 'QR Code' ? '#4895ef' : '#f8961e';
            typeBadge.style.color = 'white';
            
            historyItem.appendChild(typeBadge);
            historyItem.appendChild(content);
            historyItem.appendChild(time);
            
            historyItem.addEventListener('click', () => {
                showResult({
                    type: item.type === 'url' ? 'success' : 'text',
                    content: item.content,
                    codeType: item.codeType
                });
            });
            
            historyList.appendChild(historyItem);
        });
    }

    function formatTime(isoString) {
        const date = new Date(isoString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // Clean up on page unload
    window.addEventListener('beforeunload', () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        if (Quagga) {
            Quagga.stop();
        }
    });
});