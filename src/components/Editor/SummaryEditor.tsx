'use client';

import { useCV } from '@/lib/CVContext';
import { FileText } from 'lucide-react';

export default function SummaryEditor() {
  const { cv, updateSummary } = useCV();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 flex items-center gap-2">
        <FileText className="h-5 w-5" />
        الملخص المهني
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          اكتب ملخصاً مختصراً عن خبراتك وأهدافك المهنية
        </label>
        <textarea
          value={cv.summary}
          onChange={(e) => updateSummary(e.target.value)}
          placeholder="Results-driven software engineer with 5+ years of experience in building scalable web applications. Passionate about clean code and user-centric design..."
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
          dir="ltr"
        />
        <p className="text-xs text-gray-500 mt-1">
          {cv.summary.length}/500 حرف (يُفضل 150-300 حرف)
        </p>
      </div>
    </div>
  );
}
