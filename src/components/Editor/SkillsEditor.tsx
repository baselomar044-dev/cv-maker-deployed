'use client';

import { useCV } from '@/lib/CVContext';
import { Wrench, Plus, X } from 'lucide-react';

const skillLevels = [
  { value: 'beginner', label: 'مبتدئ', labelEn: 'Beginner' },
  { value: 'intermediate', label: 'متوسط', labelEn: 'Intermediate' },
  { value: 'advanced', label: 'متقدم', labelEn: 'Advanced' },
  { value: 'expert', label: 'خبير', labelEn: 'Expert' },
];

export default function SkillsEditor() {
  const { cv, addSkill, updateSkill, deleteSkill } = useCV();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Wrench className="h-5 w-5" />
          المهارات
        </h3>
        <button
          onClick={addSkill}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          <Plus className="h-4 w-4" />
          إضافة مهارة
        </button>
      </div>

      {cv.skills.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          <Wrench className="h-12 w-12 mx-auto mb-2 text-gray-300" />
          <p>لا توجد مهارات مضافة</p>
          <button
            onClick={addSkill}
            className="mt-2 text-blue-600 hover:underline text-sm"
          >
            أضف مهاراتك
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {cv.skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg bg-white"
            >
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                placeholder="JavaScript"
                className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                dir="ltr"
              />
              <select
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
              >
                {skillLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
              <button
                onClick={() => deleteSkill(skill.id)}
                className="text-red-500 hover:text-red-700 p-1"
                title="حذف"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
