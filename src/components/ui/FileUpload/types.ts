
export interface UploadedFile {
  id: string;
  url: string;
  file?: File;
  isMain?: boolean;
  order: number;
  name?: string;
  size?: number;
  type?: string;
}

export interface UploadConfig {
  maxFiles?: number;
  maxSize?: number; // بر حسب مگابایت
  acceptedTypes?: string[];
  multiple?: boolean;
  showPreview?: boolean;
  allowMainSelection?: boolean;
}

export interface ImageUploadProps {
  // داده‌ها
  files: UploadedFile[];
  onChange: (files: UploadedFile[]) => void;
  
  // تنظیمات
  config?: UploadConfig;
  label?: string;
  description?: string;
  className?: string;
  
  // وضعیت
  disabled?: boolean;
  loading?: boolean;
  
  // رویدادها
  onUpload?: (files: File[]) => Promise<UploadedFile[]>;
  onError?: (error: string) => void;
  onFileRemove?: (file: UploadedFile) => void;
  
  // ظاهر
  variant?: 'default' | 'compact' | 'minimal';
  aspectRatio?: 'square' | 'video' | 'auto';
}

export type UploadVariant = 'default' | 'compact' | 'minimal';
export type AspectRatio = 'square' | 'video' | 'auto';