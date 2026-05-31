
import { UploadedFile } from './types';

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const validateFile = (
  file: File,
  maxSize: number = 5,
  acceptedTypes: string[] = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
): { valid: boolean; error?: string } => {
  // بررسی حجم
  if (file.size > maxSize * 1024 * 1024) {
    return { valid: false, error: `حجم فایل نباید بیشتر از ${maxSize} مگابایت باشد` };
  }
  
  // بررسی نوع فایل
  if (!acceptedTypes.includes(file.type)) {
    return { valid: false, error: `فرمت فایل مجاز نیست. فرمت‌های مجاز: ${acceptedTypes.join(', ')}` };
  }
  
  return { valid: true };
};

export const generateFileId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const createFilePreview = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const reorderFiles = (files: UploadedFile[], startIndex: number, endIndex: number): UploadedFile[] => {
  const result = Array.from(files);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result.map((file, index) => ({ ...file, order: index }));
};