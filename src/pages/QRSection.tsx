import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Printer, Share2, Camera, QrCode as QrIcon } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { restaurantInfo } from '../data/menu';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { cn } from '../lib/utils';

export const QRSection = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isDevUrl, setIsDevUrl] = useState(false);
  const [customUrl, setCustomUrl] = useState<string>('');
  const [cleanUrl, setCleanUrl] = useState(window.location.origin);

  useEffect(() => {
    const origin = window.location.origin;
    if (origin.includes('-dev-')) {
      setIsDevUrl(true);
      setCleanUrl(origin.replace('-dev-', '-pre-'));
    } else {
      setCleanUrl(origin);
    }
  }, []);

  const qrValue = customUrl || cleanUrl;

  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;
    if (isScanning) {
      scanner = new Html5QrcodeScanner(
        "qr-reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );
      scanner.render(onScanSuccess, onScanFailure);
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(error => console.error("Failed to clear scanner", error));
      }
    };
  }, [isScanning]);

  function onScanSuccess(decodedText: string, decodedResult: any) {
    setScanResult(decodedText);
    setIsScanning(false);
    // If it's a URL, maybe open it?
    if (decodedText.startsWith('http')) {
      window.open(decodedText, '_blank');
    }
  }

  function onScanFailure(error: any) {
    // console.warn(`Code scan error = ${error}`);
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-6 pb-32 px-6 pt-6 print:p-0 print:pb-0">
      <div className="flex items-center justify-between print:hidden">
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">QR CENTER</h1>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setIsScanning(false)}
            className={cn(
              "px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all flex items-center gap-2",
              !isScanning ? "bg-white text-red-600 shadow-sm border border-red-500" : "text-gray-400"
            )}
          >
            <QrIcon size={14} />
            My QR
          </button>
          <button
            onClick={() => setIsScanning(true)}
            className={cn(
              "px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all flex items-center gap-2",
              isScanning ? "bg-white text-red-600 shadow-sm" : "text-gray-400"
            )}
          >
            <Camera size={14} />
            Scan QR
          </button>
        </div>
      </div>
      
      <div className="flex flex-col items-center gap-8">
        {isScanning ? (
          <Card className="p-6 w-full max-w-sm overflow-hidden border-2 border-red-50 shadow-xl">
            <div className="text-center mb-6">
              <h2 className="text-lg font-black text-gray-900 uppercase">SCAN ANY QR CODE</h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                Scan coupons, menus, or payments
              </p>
            </div>
            
            <div id="qr-reader" className="w-full rounded-2xl overflow-hidden border border-gray-100 bg-black aspect-square" />
            
            {scanResult && (
              <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100">
                <p className="text-[10px] font-black text-green-800 uppercase tracking-widest mb-1">Last Scan Result:</p>
                <p className="text-xs font-bold text-green-900 break-all">{scanResult}</p>
              </div>
            )}

            <div className="mt-6 p-4 bg-gray-50 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase leading-tight">
                Point your camera at a QR code to automatically scan it
              </p>
            </div>
          </Card>
        ) : (
          <>
            {/* Main QR Card */}
            <Card className="p-8 flex flex-col items-center text-center max-w-sm w-full shadow-xl border-2 border-red-500 print:border-none print:shadow-none">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-red-600 tracking-tighter uppercase italic">
              Saugat <span className="text-gray-900">Food Hub</span>
            </h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">
              Indian • Chinese • Tandoori
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-3xl shadow-inner border-2 border-red-500 mb-6">
            <QRCodeSVG
              value={qrValue}
              size={200}
              level="H"
              includeMargin={true}
              imageSettings={{
                src: "https://picsum.photos/seed/logo/40/40",
                x: undefined,
                y: undefined,
                height: 40,
                width: 40,
                excavate: true,
              }}
            />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-black text-gray-900 uppercase">Scan to View Menu</h3>
            <p className="text-sm text-gray-500 font-medium leading-tight">
              Order directly from your phone for faster service!
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 w-full flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-left">Use Shortened Link (Optional)</label>
              <input
                type="text"
                placeholder="e.g. bit.ly/saugat-menu"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
              />
              <p className="text-[9px] text-gray-400 font-medium italic">Enter your Bitly or TinyURL link here to update the QR code.</p>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Call to Order</span>
              <span className="text-lg font-black text-gray-900">{restaurantInfo.phone}</span>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm print:hidden">
          <Button variant="outline" className="gap-2" onClick={handlePrint}>
            <Printer size={18} />
            Print Poster
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => {
            const shareData = {
              title: 'Saugat Food Hub Menu',
              text: 'Check out the delicious menu at Saugat Food Hub!',
              url: qrValue,
            };
            if (navigator.share) {
              navigator.share(shareData).catch(() => {
                navigator.clipboard.writeText(qrValue);
                alert('Link copied to clipboard!');
              });
            } else {
              navigator.clipboard.writeText(qrValue);
              alert('Link copied to clipboard!');
            }
          }}>
            <Share2 size={18} />
            Share App
          </Button>
        </div>

        {/* Poster Options */}
        <div className="w-full max-w-sm space-y-4 print:hidden">
          <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest text-center">Poster Options</h4>
          <div className="grid gap-3">
            <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-gray-900">Table QR Display</span>
                <p className="text-[10px] text-gray-500 font-medium uppercase">Small size for tables</p>
              </div>
              <Button size="sm" variant="ghost">Select</Button>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-gray-900">Takeaway Counter QR</span>
                <p className="text-[10px] text-gray-500 font-medium uppercase">Large size for counters</p>
              </div>
              <Button size="sm" variant="ghost">Select</Button>
            </div>
          </div>
        </div>
      </>
    )}
      </div>
    </div>
  );
};
