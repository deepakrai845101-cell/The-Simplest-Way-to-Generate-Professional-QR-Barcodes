
export enum CodeType {
  QR = 'QR',
  BARCODE = 'BARCODE',
  BULK = 'BULK',
  HISTORY = 'HISTORY',
  SCANNER = 'SCANNER'
}

export enum BarcodeFormat {
  CODE128 = 'CODE128',
  EAN13 = 'EAN13',
  UPC = 'UPC'
}

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface CodeConfig {
  fgColor: string;
  bgColor: string;
  size: number;
  margin: number;
  ecl: ErrorCorrectionLevel;
  logo?: string;
}

export interface HistoryItem {
  id: string;
  type: CodeType;
  input: string;
  timestamp: number;
  config: CodeConfig;
  format?: BarcodeFormat;
  preview: string;
}

export type Language = 'en' | 'hi';

export type QRTemplateType = 'TEXT' | 'URL' | 'WIFI' | 'WHATSAPP' | 'EMAIL';
