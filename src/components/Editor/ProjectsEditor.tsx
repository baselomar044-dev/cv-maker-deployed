'use client';

import { useCV } from '@/lib/CVContext';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';

export default function ProjectsEditor() {
  const { cv, addProject, updateProject, deleteProject } = useCV();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <FolderGit2 className="h-5 w-5" />
          المشاريع
        </h3>
        <button
          onClick={addProject}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          <Plus className="h-4 w-4" />
          إضافة مشروع
        </button>
      </div>

      {cv.projects.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          <FolderGit2 className="h-12 w-12 mx-auto mb-2 text-gray-300" />
          <p>لا توجد مشاريع مضافة</p>
          <button
            onClick={addProject}
            className="mt-2 text-blue-600 hover:underline text-sm"
          >
            أضف مشاريعك
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.projects.map((proj, index) => (
            <div
              key={proj.id}
              className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-medium text-gray-400">
                  مشروع {index + 1}
                </span>
                <button
                  onClick={() => deleteProject(proj.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="حذف"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    اسم المشروع *
                  </label>
                  <input
                    type="text"
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                    placeholder="E-commerce Platform"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    الوصف *
                  </label>
                  <textarea
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    placeholder="Built a full-stack e-commerce platform with React and Node.js, handling 10,000+ daily active users"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    التقنيات المستخدمة
                  </label>
                  <input
                    type="text"
                    value={proj.technologies.join(', ')}
                    onChange={(e) => updateProject(proj.id, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                    placeholder="React, Node.js, PostgreSQL, AWS"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    dir="ltr"
                  />
                  <p className="text-xs text-gray-500 mt-1">افصل بين التقنيات بفاصلة</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    رابط المشروع (اختياري)
                  </label>
                  <input
                    type="url"
                    value={proj.url || ''}
                    onChange={(e) => updateProject(proj.id, 'url', e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
