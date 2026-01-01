
import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import JsBarcode from 'jsbarcode';
import JSZip from 'jszip';
import { jsPDF } from 'jspdf';
import { 
  QrCode as QrIcon, Barcode as BarcodeIcon, 
  Download, RefreshCw, Palette, Settings, ScanLine, Sparkles, ShieldCheck,
  Wifi, MessageSquare, Mail, Globe, FileText, Upload, History as HistoryIcon, X, FileDown, Layers
} from 'lucide-react';
import { CodeType, BarcodeFormat, ErrorCorrectionLevel, CodeConfig, HistoryItem, QRTemplateType } from '../types';
import SocialShare from './SocialShare';

const CodeGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CodeType>(CodeType.QR);
  const [input, setInput] = useState<string>('');
  const [barcodeFormat, setBarcodeFormat] = useState<BarcodeFormat>(BarcodeFormat.CODE128);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  // Templates state
  const [activeTemplate, setActiveTemplate] = useState<QRTemplateType>('URL');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiSecurity, setWifiSecurity] = useState('WPA');
  const [waNumber, setWaNumber] = useState('');
  const [waText, setWaText] = useState('');
  const [emailAddr, setEmailAddr] = useState('');
  const [emailSub, setEmailSub] = useState('');
  const [emailBody, setEmailBody] = useState('');

  const [config, setConfig] = useState<CodeConfig>({
    fgColor: '#0f172a',
    bgColor: '#ffffff',
    size: 1000,
    margin: 4,
    ecl: 'M'
  });

  useEffect(() => {
    const saved = localStorage.getItem('code_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (activeTab === CodeType.QR) {
      let finalInput = input;
      if (activeTemplate === 'WIFI') {
        finalInput = `WIFI:S:${wifiSsid};T:${wifiSecurity};P:${wifiPass};;`;
      } else if (activeTemplate === 'WHATSAPP') {
        finalInput = `https://wa.me/${waNumber.replace(/\+/g, '')}?text=${encodeURIComponent(waText)}`;
      } else if (activeTemplate === 'EMAIL') {
        finalInput = `mailto:${emailAddr}?subject=${encodeURIComponent(emailSub)}&body=${encodeURIComponent(emailBody)}`;
      }
      setInput(finalInput);
    }
  }, [activeTemplate, wifiSsid, wifiPass, wifiSecurity, waNumber, waText, emailAddr, emailSub, emailBody, activeTab]);

  const saveToHistory = (preview: string, text: string) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: activeTab,
      input: text,
      timestamp: Date.now(),
      config: { ...config },
      format: activeTab === CodeType.BARCODE ? barcodeFormat : undefined,
      preview
    };
    const updated = [newItem, ...history].slice(0, 20);
    setHistory(updated);
    localStorage.setItem('code_history', JSON.stringify(updated));
  };

  const generateSingle = async (text: string, type: CodeType): Promise<string> => {
    const canvas = document.createElement('canvas');
    if (type === CodeType.QR || type === CodeType.BULK) {
      await QRCode.toCanvas(canvas, text, {
        width: config.size,
        margin: config.margin,
        color: { dark: config.fgColor, light: config.bgColor },
        errorCorrectionLevel: config.ecl
      });
    } else {
      JsBarcode(canvas, text, {
        format: barcodeFormat,
        displayValue: false,
        lineColor: config.fgColor,
        background: config.bgColor,
        width: 4,
        height: 150,
        margin: config.margin * 10
      });
    }
    return canvas.toDataURL('image/png');
  };

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateSingle(input.trim(), activeTab);
      setPreviewUrl(result);
      saveToHistory(result, input.trim());
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setIsGenerating(false), 400);
    }
  };

  const handleBulkZip = async () => {
    const lines = input.split('\n').filter(l => l.trim());
    if (lines.length === 0) return;
    
    setIsGenerating(true);
    const zip = new JSZip();
    
    for (let i = 0; i < lines.length; i++) {
      const text = lines[i].trim();
      const dataUrl = await generateSingle(text, CodeType.QR);
      const base64 = dataUrl.split(',')[1];
      zip.file(`qr-${i + 1}.png`, base64, { base64: true });
    }
    
    const content = await zip.generateAsync({ type: 'blob' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(content);
    a.download = `bulk-qr-${Date.now()}.zip`;
    a.click();
    setIsGenerating(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setInput(event.target?.result as string);
    };
    reader.readAsText(file);
  };

  const downloadSVG = async () => {
    let svgData = '';
    if (activeTab === CodeType.QR) {
      svgData = await QRCode.toString(input, {
        type: 'svg',
        width: config.size,
        margin: config.margin,
        color: { dark: config.fgColor, light: config.bgColor }
      });
    } else {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      JsBarcode(svg, input, { format: barcodeFormat, displayValue: false, lineColor: config.fgColor, background: config.bgColor });
      svgData = new XMLSerializer().serializeToString(svg);
    }
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code-${Date.now()}.svg`;
    a.click();
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-2 md:px-4">
      {/* Top Navigation Tabs */}
      <div className="flex bg-white/5 backdrop-blur-md p-1.5 rounded-2xl md:rounded-3xl mb-8 border border-white/10 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {[
          { id: CodeType.QR, label: 'QR Code', icon: <QrIcon className="w-4 h-4 md:w-5 h-5" /> },
          { id: CodeType.BARCODE, label: 'Barcode', icon: <BarcodeIcon className="w-4 h-4 md:w-5 h-5" /> },
          { id: CodeType.BULK, label: 'Bulk', icon: <Layers className="w-4 h-4 md:w-5 h-5" /> },
          { id: CodeType.HISTORY, label: 'History', icon: <HistoryIcon className="w-4 h-4 md:w-5 h-5" /> }
        ].map((tab) => (
          <button 
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setPreviewUrl(''); }}
            className={`flex-1 min-w-[100px] py-3 md:py-4 px-4 rounded-xl md:rounded-2xl flex items-center justify-center gap-2 font-bold transition-all text-xs md:text-sm ${activeTab === tab.id ? 'bg-white text-primary shadow-lg scale-[1.02]' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-start">
        
        {/* Main Workspace */}
        <div className="lg:col-span-3 space-y-6">
          <div className="saas-card rounded-[2rem] p-6 md:p-10 space-y-8">
            
            {activeTab === CodeType.HISTORY ? (
              <div className="space-y-4 animate-fade-in">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-900">Recently Generated</h3>
                  {history.length > 0 && (
                    <button 
                      onClick={() => { if(confirm('Clear all?')){setHistory([]); localStorage.removeItem('code_history');}}}
                      className="text-[10px] font-black uppercase text-red-500 tracking-widest hover:text-red-600"
                    >
                      Clear History
                    </button>
                  )}
                </div>
                {history.length > 0 ? history.map((item) => (
                  <div key={item.id} className="group p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-4 hover:border-primary/30 transition-all">
                    <img src={item.preview} className="w-12 h-12 bg-white rounded-lg p-1 border border-slate-200" alt="thumb" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{item.input}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(item.timestamp).toLocaleDateString()}</p>
                    </div>
                    <button 
                      onClick={() => {
                        setInput(item.input);
                        setActiveTab(item.type);
                        setPreviewUrl(item.preview);
                        if (item.format) setBarcodeFormat(item.format);
                      }}
                      className="p-2 bg-white border border-slate-200 rounded-lg text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                )) : (
                  <div className="text-center py-20 opacity-30 text-slate-400">
                    <HistoryIcon className="w-12 h-12 mx-auto mb-4" />
                    <p className="font-bold">No items found</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-8 animate-fade-in">
                
                {activeTab === CodeType.QR && (
                  <div className="flex flex-wrap gap-2 mb-2">
                    {[
                      { id: 'URL', icon: <Globe className="w-3.5 h-3.5" />, label: 'Link' },
                      { id: 'TEXT', icon: <FileText className="w-3.5 h-3.5" />, label: 'Text' },
                      { id: 'WIFI', icon: <Wifi className="w-3.5 h-3.5" />, label: 'WiFi' },
                      { id: 'WHATSAPP', icon: <MessageSquare className="w-3.5 h-3.5" />, label: 'WhatsApp' },
                      { id: 'EMAIL', icon: <Mail className="w-3.5 h-3.5" />, label: 'Email' }
                    ].map((tpl) => (
                      <button 
                        key={tpl.id}
                        onClick={() => setActiveTemplate(tpl.id as QRTemplateType)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold transition-all border ${activeTemplate === tpl.id ? 'bg-primary/10 border-primary text-primary shadow-sm' : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100'}`}
                      >
                        {tpl.icon} {tpl.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input Area */}
                <div className="space-y-4">
                  {activeTab === CodeType.QR && activeTemplate === 'WIFI' ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Network SSID</label>
                        <input type="text" value={wifiSsid} onChange={e => setWifiSsid(e.target.value)} className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-4 focus:ring-primary/5 outline-none" placeholder="Home WiFi" />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Password</label>
                        <input type="password" value={wifiPass} onChange={e => setWifiPass(e.target.value)} className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-4 focus:ring-primary/5 outline-none" placeholder="********" />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Security</label>
                        <select value={wifiSecurity} onChange={e => setWifiSecurity(e.target.value)} className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none">
                          <option value="WPA">WPA/WPA2</option>
                          <option value="WEP">WEP</option>
                          <option value="nopass">None</option>
                        </select>
                      </div>
                    </div>
                  ) : activeTab === CodeType.BULK ? (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enter list (One per line)</label>
                        <label className="flex items-center gap-2 text-[10px] font-black text-primary uppercase cursor-pointer hover:underline">
                          <Upload className="w-3.5 h-3.5" /> Upload CSV
                          <input type="file" accept=".csv,.txt" onChange={handleFileUpload} className="hidden" />
                        </label>
                      </div>
                      <textarea 
                        value={input} onChange={e => setInput(e.target.value)}
                        className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium resize-none shadow-inner"
                        placeholder="example.com&#10;google.com&#10;openai.com"
                      />
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Content</label>
                      <input 
                        type="text" 
                        value={input} 
                        onChange={e => setInput(e.target.value)} 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium shadow-inner"
                        placeholder={activeTab === CodeType.BARCODE ? "Enter numbers..." : "Enter text or URL..."}
                      />
                    </div>
                  )}
                </div>

                {/* Customization Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                      <Palette className="w-3.5 h-3.5 text-primary" /> Branding
                    </h4>
                    <div className="flex justify-around items-center">
                      <div className="text-center">
                        <input type="color" value={config.fgColor} onChange={e => setConfig({...config, fgColor: e.target.value})} className="w-12 h-12 rounded-xl cursor-pointer border-2 border-white shadow-sm block mx-auto mb-2" />
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Code</span>
                      </div>
                      <div className="text-center">
                        <input type="color" value={config.bgColor} onChange={e => setConfig({...config, bgColor: e.target.value})} className="w-12 h-12 rounded-xl cursor-pointer border-2 border-white shadow-sm block mx-auto mb-2" />
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Bg</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                      <Settings className="w-3.5 h-3.5 text-primary" /> Format
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold text-slate-500 uppercase">Margin</span>
                         <span className="text-[10px] font-black text-primary">{config.margin}px</span>
                      </div>
                      <input type="range" min="0" max="10" value={config.margin} onChange={e => setConfig({...config, margin: parseInt(e.target.value)})} className="w-full h-1 bg-slate-200 rounded-full appearance-none accent-primary" />
                    </div>
                  </div>
                </div>

                {activeTab === CodeType.BULK ? (
                  <button onClick={handleBulkZip} disabled={!input || isGenerating} className="w-full py-5 bg-cyan-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-cyan-500/20 hover:bg-cyan-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50">
                    {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <FileDown className="w-5 h-5" />}
                    Generate Bulk Pack (.ZIP)
                  </button>
                ) : (
                  <button onClick={handleGenerate} disabled={!input || isGenerating} className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50">
                    {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    Generate Code
                  </button>
                )}

                <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pt-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> Secure • No Data Tracking
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Section - Always visible on mobile below inputs */}
        <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-12">
          <div className="saas-card rounded-[2.5rem] p-8 flex flex-col items-center text-center">
            <h3 className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mb-6">Live Preview</h3>
            
            <div className="relative w-full aspect-square max-w-[320px] bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 flex items-center justify-center p-6 mb-8 overflow-hidden group shadow-inner">
              {previewUrl ? (
                <div className="animate-fade-in">
                  <img src={previewUrl} className="max-w-full h-auto drop-shadow-2xl transition-transform group-hover:scale-105 duration-500" alt="Result" />
                </div>
              ) : (
                <div className="text-slate-300 flex flex-col items-center gap-4 opacity-30">
                  <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-pulse" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Waiting for data</p>
                </div>
              )}
              {previewUrl && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[9px] px-3 py-1 rounded-full font-black tracking-widest uppercase shadow-md">Verified</div>
              )}
            </div>

            {previewUrl && activeTab !== CodeType.BULK && (
              <div className="w-full space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => {
                      const a = document.createElement('a');
                      a.href = previewUrl;
                      a.download = `code-${Date.now()}.png`;
                      a.click();
                    }}
                    className="py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all active:scale-95 text-xs md:text-sm"
                  >
                    <Download className="w-4 h-4" /> Download PNG
                  </button>
                  <button 
                    onClick={downloadSVG}
                    className="py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all active:scale-95 text-xs md:text-sm"
                  >
                    <FileText className="w-4 h-4" /> SVG Vector
                  </button>
                  <button 
                    onClick={() => {
                      const doc = new jsPDF();
                      doc.addImage(previewUrl, 'PNG', 10, 10, 190, 190);
                      doc.save(`print-code-${Date.now()}.pdf`);
                    }}
                    className="py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all active:scale-95 text-xs md:text-sm col-span-2"
                  >
                    <FileDown className="w-4 h-4" /> Export for Print (PDF)
                  </button>
                </div>
                <div className="pt-6 border-t border-slate-100 w-full">
                  <SocialShare imageUrl={previewUrl} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeGenerator;
