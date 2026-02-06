'use client';

import { useState } from 'react';
import { useCV } from '@/lib/CVContext';

interface CVManagerProps {
  onClose: () => void;
}

export const CVManager: React.FC<CVManagerProps> = ({ onClose }) => {
  const {
    cv,
    cvs,
    switchCV,
    createCV,
    duplicateCurrentCV,
    deleteCurrentCV,
    renameCV,
    language,
    t,
  } = useCV();

  const [showNewForm, setShowNewForm] = useState(false);
  const [newCVName, setNewCVName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleCreate = () => {
    if (newCVName.trim()) {
      createCV(newCVName.trim());
      setNewCVName('');
      setShowNewForm(false);
    }
  };

  const handleDuplicate = (cvId: string, currentName: string) => {
    const newName = prompt(
      language === 'ar' ? 'اسم السيرة الجديدة:' : 'New CV name:',
      `${currentName} (${language === 'ar' ? 'نسخة' : 'copy'})`
    );
    if (newName) {
      duplicateCurrentCV(newName);
    }
  };

  const handleDelete = () => {
    if (cvs.length <= 1) {
      alert(language === 'ar' ? 'لا يمكن حذف السيرة الوحيدة' : 'Cannot delete the only CV');
      return;
    }
    
    if (confirm(language === 'ar' ? 'هل أنت متأكد من حذف هذه السيرة؟' : 'Are you sure you want to delete this CV?')) {
      deleteCurrentCV();
    }
  };

  const handleRename = (cvId: string) => {
    if (editName.trim() && cvId === cv.id) {
      renameCV(editName.trim());
    }
    setEditingId(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">📁 {t('myCVs')}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {/* New CV Button */}
          {!showNewForm ? (
            <button
              onClick={() => setShowNewForm(true)}
              className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition mb-4"
            >
              + {t('createNewCV')}
            </button>
          ) : (
            <div className="p-4 bg-blue-50 rounded-lg mb-4">
              <input
                type="text"
                value={newCVName}
                onChange={(e) => setNewCVName(e.target.value)}
                placeholder={language === 'ar' ? 'اسم السيرة الجديدة' : 'New CV name'}
                className="w-full px-3 py-2 border rounded-lg mb-2"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              />
              <div className="flex gap-2">
                <button
                  onClick={handleCreate}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
                >
                  {t('add')}
                </button>
                <button
                  onClick={() => {
                    setShowNewForm(false);
                    setNewCVName('');
                  }}
                  className="px-4 py-2 bg-gray-200 rounded-lg text-sm"
                >
                  {t('cancel')}
                </button>
              </div>
            </div>
          )}

          {/* CV List */}
          <div className="space-y-2">
            {cvs.map((cvItem) => (
              <div
                key={cvItem.id}
                className={`p-4 rounded-lg border transition ${
                  cvItem.id === cv.id
                    ? 'bg-blue-50 border-blue-300'
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    {editingId === cvItem.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="px-2 py-1 border rounded"
                        autoFocus
                        onBlur={() => handleRename(cvItem.id)}
                        onKeyDown={(e) => e.key === 'Enter' && handleRename(cvItem.id)}
                      />
                    ) : (
                      <div
                        className="font-medium cursor-pointer"
                        onClick={() => {
                          if (cvItem.id === cv.id) {
                            setEditingId(cvItem.id);
                            setEditName(cvItem.name);
                          }
                        }}
                      >
                        {cvItem.name}
                        {cvItem.id === cv.id && (
                          <span className="mx-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                            {language === 'ar' ? 'الحالية' : 'Active'}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="text-sm text-gray-500 mt-1">
                      {cvItem.personalInfo.fullName || (language === 'ar' ? 'بدون اسم' : 'No name')}
                      {' • '}
                      {language === 'ar' ? 'آخر تعديل: ' : 'Updated: '}
                      {formatDate(cvItem.updatedAt)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {cvItem.id !== cv.id && (
                      <button
                        onClick={() => switchCV(cvItem.id)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm"
                      >
                        {t('switchCV')}
                      </button>
                    )}
                    <button
                      onClick={() => handleDuplicate(cvItem.id, cvItem.name)}
                      className="p-2 hover:bg-gray-200 rounded-lg text-gray-500"
                      title={t('duplicateCV')}
                    >
                      📋
                    </button>
                    {cvItem.id === cv.id && cvs.length > 1 && (
                      <button
                        onClick={handleDelete}
                        className="p-2 hover:bg-red-100 rounded-lg text-red-500"
                        title={t('deleteCV')}
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                </div>

                {/* CV Stats */}
                <div className="mt-2 flex gap-2 text-xs text-gray-500">
                  <span className="bg-gray-100 rounded px-2 py-0.5">
                    💼 {cvItem.experience.length}
                  </span>
                  <span className="bg-gray-100 rounded px-2 py-0.5">
                    🎓 {cvItem.education.length}
                  </span>
                  <span className="bg-gray-100 rounded px-2 py-0.5">
                    ⚡ {cvItem.skills.length}
                  </span>
                  <span className="bg-gray-100 rounded px-2 py-0.5">
                    🎨 {cvItem.templateId}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 text-sm text-gray-500 text-center">
          {language === 'ar' 
            ? `لديك ${cvs.length} سيرة ذاتية` 
            : `You have ${cvs.length} CV(s)`}
        </div>
      </div>
    </div>
  );
};
