// src/components/ui/FileUpload/ImageUpload.tsx
'use client';

import { useState, useRef, useCallback } from 'react';
import { FiUpload, FiX, FiStar, FiMove, FiFile, FiAlertCircle } from 'react-icons/fi';
import Image from 'next/image';
import { ImageUploadProps, UploadedFile } from './types';
import { validateFile, generateFileId, createFilePreview, formatFileSize } from './utils';
import { clsx } from 'clsx';

const defaultConfig = {
  maxFiles: 10,
  maxSize: 5,
  acceptedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'],
  multiple: true,
  showPreview: true,
  allowMainSelection: true,
};

export default function ImageUpload({
  files,
  onChange,
  config = {},
  label,
  description,
  className = '',
  disabled = false,
  loading = false,
  onUpload,
  onError,
  onFileRemove,
  variant = 'default',
  aspectRatio = 'square',
}: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mergedConfig = { ...defaultConfig, ...config };

  const showError = (message: string) => {
    setError(message);
    onError?.(message);
    setTimeout(() => setError(null), 3000);
  };

  const handleFiles = async (selectedFiles: File[]) => {
    // بررسی تعداد فایل‌ها
    if (files.length + selectedFiles.length > mergedConfig.maxFiles) {
      showError(`حداکثر ${mergedConfig.maxFiles} فایل می‌توانید آپلود کنید`);
      return;
    }

    // اعتبارسنجی فایل‌ها
    const validFiles: File[] = [];
    for (const file of selectedFiles) {
      const validation = validateFile(file, mergedConfig.maxSize, mergedConfig.acceptedTypes);
      if (validation.valid) {
        validFiles.push(file);
      } else {
        showError(validation.error || 'فایل نامعتبر است');
      }
    }

    if (validFiles.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      let newFiles: UploadedFile[];
      
      if (onUpload) {
        // استفاده از تابع آپلود سفارشی
        newFiles = await onUpload(validFiles);
      } else {
        // آپلود محلی (برای توسعه)
        newFiles = await Promise.all(
          validFiles.map(async (file, index) => ({
            id: generateFileId(),
            url: await createFilePreview(file),
            file: file,
            isMain: files.length === 0 && index === 0 && mergedConfig.allowMainSelection,
            order: files.length + index,
            name: file.name,
            size: file.size,
            type: file.type,
          }))
        );
      }
      
      onChange([...files, ...newFiles]);
    } catch (err) {
      showError('خطا در آپلود فایل');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    await handleFiles(droppedFiles);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    await handleFiles(selectedFiles);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (fileToRemove: UploadedFile) => {
    const newFiles = files.filter(f => f.id !== fileToRemove.id);
    
    // اگر فایل اصلی حذف شد، اولین فایل را به عنوان اصلی انتخاب کن
    if (fileToRemove.isMain && newFiles.length > 0 && mergedConfig.allowMainSelection) {
      newFiles[0].isMain = true;
    }
    
    onChange(newFiles);
    onFileRemove?.(fileToRemove);
  };

  const setMainFile = (fileId: string) => {
    if (!mergedConfig.allowMainSelection) return;
    
    const newFiles = files.map(file => ({
      ...file,
      isMain: file.id === fileId,
    }));
    onChange(newFiles);
  };

  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case 'square':
        return 'aspect-square';
      case 'video':
        return 'aspect-video';
      case 'auto':
        return 'aspect-auto';
      default:
        return 'aspect-square';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'compact':
        return 'p-4';
      case 'minimal':
        return 'p-2 border-dashed';
      default:
        return 'p-8';
    }
  };

  return (
    <div className={clsx('space-y-4', className)}>
      {/* هدر */}
      {(label || description) && (
        <div>
          {label && (
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {label}
              {mergedConfig.maxFiles && (
                <span className="text-xs text-gray-400 mr-2">
                  (حداکثر {mergedConfig.maxFiles} فایل)
                </span>
              )}
            </label>
          )}
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
      )}

      {/* خطا */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-error-50 text-error-600 rounded-lg text-sm">
          <FiAlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {/* منطقه آپلود */}
      <div
        className={clsx(
          'relative border-2 border-dashed rounded-xl text-center transition-colors',
          getVariantClasses(),
          dragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400',
          (disabled || uploading) && 'opacity-50 cursor-not-allowed'
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple={mergedConfig.multiple}
          accept={mergedConfig.acceptedTypes.join(',')}
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled || uploading}
        />
        
        <FiUpload className={clsx(
          'mx-auto text-gray-400 mb-3',
          variant === 'compact' ? 'h-6 w-6' : 'h-10 w-10'
        )} />
        
        <p className="text-sm text-gray-600">
          فایل‌های خود را اینجا بکشید و رها کنید
        </p>
        <p className="text-xs text-gray-400 mt-1">یا</p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="mt-2 px-4 py-2 text-sm text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50"
          disabled={disabled || uploading}
        >
          انتخاب از کامپیوتر
        </button>
        
        <p className="text-xs text-gray-400 mt-3">
          فرمت‌های مجاز: {mergedConfig.acceptedTypes.join(', ')} | حداکثر حجم: {mergedConfig.maxSize} مگابایت
        </p>
        
        {(uploading || loading) && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
          </div>
        )}
      </div>

      {/* گالری فایل‌ها */}
      {files.length > 0 && mergedConfig.showPreview && (
        <div className={clsx(
          'grid gap-4',
          variant === 'compact' ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
        )}>
          {files.map((file) => (
            <div
              key={file.id}
              className="relative group rounded-lg overflow-hidden border border-gray-200 bg-gray-50"
            >
              <div className={clsx('relative', getAspectRatioClass())}>
                {file.type?.startsWith('image/') ? (
                  <Image
                    src={file.url}
                    alt={file.name || 'Preview'}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <FiFile className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>
              
              {/* اطلاعات فایل (برای compact) */}
              {variant === 'compact' && file.name && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-1 truncate">
                  {file.name.length > 20 ? file.name.substring(0, 20) + '...' : file.name}
                </div>
              )}
              
              {/* برچسب اصلی */}
              {file.isMain && mergedConfig.allowMainSelection && (
                <div className="absolute top-2 right-2 bg-primary-500 text-white text-xs px-2 py-0.5 rounded-full">
                  اصلی
                </div>
              )}
              
              {/* دکمه‌های اکشن */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {!file.isMain && mergedConfig.allowMainSelection && (
                  <button
                    onClick={() => setMainFile(file.id)}
                    className="p-1.5 bg-white rounded-lg hover:bg-primary-50 transition-colors"
                    title="تنظیم به عنوان اصلی"
                  >
                    <FiStar className="w-4 h-4 text-gray-600" />
                  </button>
                )}
                <button
                  onClick={() => removeFile(file)}
                  className="p-1.5 bg-white rounded-lg hover:bg-error-50 transition-colors"
                  title="حذف"
                >
                  <FiX className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* نمایش اطلاعات فایل‌ها (برای minimal) */}
      {variant === 'minimal' && files.length > 0 && (
        <div className="space-y-1">
          {files.map((file) => (
            <div key={file.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <FiFile className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {file.name || 'فایل'} 
                  {file.size && ` (${formatFileSize(file.size)})`}
                </span>
                {file.isMain && (
                  <span className="text-xs text-primary-600">(اصلی)</span>
                )}
              </div>
              <button
                onClick={() => removeFile(file)}
                className="p-1 text-gray-400 hover:text-error-500"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}