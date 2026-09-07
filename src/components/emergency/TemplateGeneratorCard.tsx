'use client';

import React, { useState } from 'react';
import { KitTemplateItem } from '@/types/kit';
import { Copy, Check, Printer, FileText, Lock, RefreshCw, Eye } from 'lucide-react';

interface TemplateGeneratorCardProps {
  template: KitTemplateItem;
}

export const TemplateGeneratorCard: React.FC<TemplateGeneratorCardProps> = ({ template }) => {
  // Session-only React state — NEVER saved to localStorage
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFormData({});
  };

  // Generate output text by replacing {{fieldKey}} placeholders
  const generateOutputText = () => {
    let text = template.templateText;
    const currentDateStr = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    text = text.replace(/{{currentDate}}/g, currentDateStr);

    template.fields.forEach((field) => {
      const value = (formData[field.key] || '').trim();
      const placeholderRegex = new RegExp(`{{${field.key}}}`, 'g');
      text = text.replace(placeholderRegex, value || `[${field.label} Required]`);
    });

    return text;
  };

  const generatedStatement = generateOutputText();

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedStatement);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${template.title}</title>
            <style>
              body { font-family: monospace; padding: 40px; line-height: 1.6; white-space: pre-wrap; font-size: 14px; }
              h1 { font-family: sans-serif; font-size: 18px; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 8px; }
            </style>
          </head>
          <body>
            <div style="font-family: sans-serif; font-size: 11px; color: #666; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">WhatNow? Action Preparation Sheet • Not an official government form</div>
            <h1>${template.title}</h1>
            <div>${generatedStatement}</div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-soft-sm p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-charcoal-900 text-base">{template.title}</h3>
            <p className="text-xs text-stone-500">{template.description}</p>
          </div>
        </div>

        <button
          onClick={() => setIsPreviewOpen(!isPreviewOpen)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-warm-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors self-start sm:self-auto"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{isPreviewOpen ? 'Hide Preview' : 'Preview Statement'}</span>
        </button>
      </div>

      {/* Privacy Notice Microcopy */}
      <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-amber-950 text-xs font-medium flex items-center gap-2">
        <Lock className="w-4 h-4 text-amber-700 shrink-0" />
        <span>
          <strong>Privacy Safe:</strong> Inputs stay strictly in temporary browser session memory. WhatNow? does not store passwords, PINs, or card numbers.
        </span>
      </div>

      {/* Input Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {template.fields.map((field) => (
          <div key={field.key} className={field.key === 'circumstances' || field.key === 'incidentDetails' ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              {field.label} {field.required && <span className="text-red-500">*</span>}
              {field.sensitive && <span className="ml-1 text-[10px] text-amber-800 font-semibold">(Sensitive)</span>}
            </label>

            {field.key === 'circumstances' || field.key === 'incidentDetails' ? (
              <textarea
                value={formData[field.key] || ''}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                placeholder={field.placeholder || `Describe ${field.label.toLowerCase()}...`}
                rows={3}
                className="w-full p-3 rounded-xl border border-stone-300 text-xs text-charcoal-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-600 bg-white"
              />
            ) : (
              <input
                type={field.sensitive ? 'password' : 'text'}
                value={formData[field.key] || ''}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-semibold text-charcoal-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-600 bg-white"
              />
            )}
          </div>
        ))}
      </div>

      {/* Generated Statement Preview Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-stone-500 uppercase tracking-wider">
          <span>Generated Copyable Statement</span>
          <button
            onClick={handleReset}
            className="text-stone-400 hover:text-stone-700 inline-flex items-center gap-1 font-normal lowercase transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>clear fields</span>
          </button>
        </div>

        <div className="p-4 rounded-xl bg-warm-50 border border-stone-200 font-mono text-xs text-stone-800 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
          {generatedStatement}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        {template.printable && (
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-stone-300 hover:bg-stone-100 text-stone-700 font-bold text-xs shadow-soft-xs transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Document</span>
          </button>
        )}

        <button
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs shadow-soft-sm transition-all active:scale-[0.98] ${
            copied
              ? 'bg-emerald-600 text-white'
              : 'bg-charcoal-900 hover:bg-charcoal-800 text-warm-50'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-white" />
              <span>Copied Statement!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>COPY STATEMENT</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
