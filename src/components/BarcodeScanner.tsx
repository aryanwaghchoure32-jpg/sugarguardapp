import { useEffect, useRef, useState, useCallback } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, AlertCircle, X, Zap, SwitchCamera } from 'lucide-react';

interface ScannerProps {
  onScan: (barcode: string) => void;
  isScanning: boolean;
  onStop: () => void;
}

export default function BarcodeScanner({ onScan, isScanning, onStop }: ScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState('');
  const [scanCount, setScanCount] = useState(0);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (scannerRef.current) {
      scannerRef.current.stop().catch(() => {});
      scannerRef.current.clear();
      scannerRef.current = null;
    }
    setCameraReady(false);
    setScanning(false);
  }, []);

  const startCamera = useCallback(async (facing: 'environment' | 'user') => {
    stopCamera();
    setCameraError(null);
    setCameraReady(false);

    try {
      // Start the video stream first so user can SEE the camera
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facing,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        }
      });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraReady(true);
      }

      // Now start barcode detection using Html5Qrcode on the hidden element
      const scanner = new Html5Qrcode('barcode-hidden-reader');
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: facing },
        {
          fps: 10,
          qrbox: { width: 250, height: 150 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          if (decodedText && decodedText !== lastScan) {
            setLastScan(decodedText);
            setScanCount(c => c + 1);
            // Small vibration feedback if available
            if (navigator.vibrate) navigator.vibrate(100);
            stopCamera();
            onScan(decodedText);
          }
        },
        () => {} // ignore scan errors
      );
      setScanning(true);
    } catch (err: any) {
      console.error('Camera error:', err);
      if (err.name === 'NotAllowedError') {
        setCameraError('Camera access denied. Please allow camera permission in your browser settings and reload.');
      } else if (err.name === 'NotFoundError') {
        setCameraError('No camera found on this device. Try entering the barcode manually.');
      } else if (err.name === 'NotReadableError') {
        setCameraError('Camera is already in use by another app. Close other apps and try again.');
      } else {
        setCameraError(`Camera error: ${err.message || 'Unknown error'}. Try the manual entry option.`);
      }
    }
  }, [lastScan, onScan, stopCamera]);

  useEffect(() => {
    if (isScanning) {
      startCamera(facingMode);
    }
    return () => { stopCamera(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isScanning]);

  const handleSwitchCamera = useCallback(() => {
    const newFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(newFacing);
    startCamera(newFacing);
  }, [facingMode, startCamera]);

  if (!isScanning) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Hidden element for html5-qrcode library */}
      <div id="barcode-hidden-reader" style={{ width: 1, height: 1, overflow: 'hidden', position: 'absolute', opacity: 0 }} />

      {/* Top bar */}
      <div className="flex items-center justify-between p-4 bg-black/80 backdrop-blur-xl z-10">
        <div className="flex items-center gap-3">
          <div className={`w-2.5 h-2.5 rounded-full ${scanning ? 'bg-emerald-400 animate-pulse' : cameraReady ? 'bg-amber-400' : 'bg-zinc-500'}`} />
          <span className="text-white font-semibold text-[15px]">
            {scanning ? 'Scanning...' : cameraReady ? 'Starting...' : 'Camera'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSwitchCamera}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            title="Switch camera"
          >
            <SwitchCamera className="w-4.5 h-4.5 text-white" />
          </button>
          <button
            onClick={() => { stopCamera(); onStop(); }}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Camera Preview - THE MAIN VIEW */}
      <div className="flex-1 relative flex items-center justify-center bg-zinc-950 overflow-hidden">
        {cameraError ? (
          <div className="p-8 text-center max-w-sm mx-auto">
            <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Camera Error</h3>
            <p className="text-zinc-400 text-[14px] leading-relaxed mb-4">{cameraError}</p>
            <p className="text-zinc-600 text-[12px]">
              Use the manual barcode entry option instead.
            </p>
          </div>
        ) : (
          <>
            {/* Live video feed */}
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="w-full h-full object-cover"
              style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
            />

            {/* Scanning overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Dark overlay with cutout */}
              <div className="absolute inset-0">
                {/* Top */}
                <div className="absolute top-0 left-0 right-0 h-[calc(50%-80px)] bg-black/50" />
                {/* Bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-[calc(50%-80px)] bg-black/50" />
                {/* Left */}
                <div className="absolute top-[calc(50%-80px)] bottom-[calc(50%-80px)] left-0 w-[calc(50%-130px)] bg-black/50" />
                {/* Right */}
                <div className="absolute top-[calc(50%-80px)] bottom-[calc(50%-80px)] right-0 w-[calc(50%-130px)] bg-black/50" />
              </div>

              {/* Scan frame */}
              <div className="relative w-[260px] h-[160px]">
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-emerald-400 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-[3px] border-r-[3px] border-emerald-400 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[3px] border-l-[3px] border-emerald-400 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-emerald-400 rounded-br-lg" />

                {/* Scanning line animation */}
                {scanning && (
                  <div className="absolute left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-bounce"
                    style={{ animationDuration: '2s', animationTimingFunction: 'linear', top: '50%' }}
                  />
                )}
              </div>
            </div>

            {/* Camera not ready message */}
            {!cameraReady && !cameraError && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                <div className="text-center">
                  <div className="w-12 h-12 border-3 border-white/20 border-t-emerald-400 rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-white font-medium">Starting camera...</p>
                  <p className="text-zinc-500 text-[12px] mt-1">Allow camera permission if prompted</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom info bar */}
      <div className="bg-black/80 backdrop-blur-xl p-4 space-y-3 z-10">
        {/* Status */}
        <div className="flex items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-zinc-400" />
            <span className="text-zinc-400 text-[13px]">
              {scanning ? 'Point camera at barcode' : cameraReady ? 'Preparing scanner...' : 'Waiting for camera...'}
            </span>
          </div>
          {scanning && (
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 text-[12px] font-medium">LIVE</span>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="flex justify-center gap-6">
          {[
            { icon: '📱', tip: 'Hold steady' },
            { icon: '📏', tip: '6-8 inches away' },
            { icon: '💡', tip: 'Good lighting' },
          ].map(item => (
            <div key={item.tip} className="flex items-center gap-1.5">
              <span className="text-[14px]">{item.icon}</span>
              <span className="text-zinc-500 text-[11px]">{item.tip}</span>
            </div>
          ))}
        </div>

        {/* Scan count */}
        {scanCount > 0 && (
          <div className="text-center text-zinc-600 text-[11px]">
            Scans attempted: {scanCount}
          </div>
        )}
      </div>
    </div>
  );
}
