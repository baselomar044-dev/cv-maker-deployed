'use client';

import { useState } from 'react';
import { useCV } from '@/lib/CVContext';
import PersonalInfoEditor from './PersonalInfoEditor';
import SummaryEditor from './SummaryEditor';
import ExperienceEditor from './ExperienceEditor';
import EducationEditor from './EducationEditor';
import SkillsEditor from './SkillsEditor';
import LanguagesEditor from './LanguagesEditor';
import CertificationsEditor from './CertificationsEditor';
import ProjectsEditor from './ProjectsEditor';
import { ChevronDown, ChevronUp, User, FileText, Briefcase, GraduationCap, Wrench, Languages, Award, FolderGit2 } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  component: React.ComponentType;
}

const sections: Section[] = [
  { id: 'personal', title: 'المعلومات الشخصية', icon: <User className="h-4 w-4" />, component: PersonalInfoEditor },
  { id: 'summary', title: 'الملخص المهني', icon: <FileText className="h-4 w-4" />, component: SummaryEditor },
  { id: 'experience', title: 'الخبرات العملية', icon: <Briefcase className="h-4 w-4" />, component: ExperienceEditor },
  { id: 'education', title: 'التعليم', icon: <GraduationCap className="h-4 w-4" />, component: EducationEditor },
  { id: 'skills', title: 'المهارات', icon: <Wrench className="h-4 w-4" />, component: SkillsEditor },
  { id: 'languages', title: 'اللغات', icon: <Languages className="h-4 w-4" />, component: LanguagesEditor },
  { id: 'certifications', title: 'الشهادات', icon: <Award className="h-4 w-4" />, component: CertificationsEditor },
  { id: 'projects', title: 'المشاريع', icon: <FolderGit2 className="h-4 w-4" />, component: ProjectsEditor },
];

export default function EditorPanel() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['personal', 'summary']);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-2">
        {sections.map((section) => {
          const isExpanded = expandedSections.includes(section.id);
          const Component = section.component;

          return (
            <div
              key={section.id}
              className="border border-gray-200 rounded-lg overflow-hidden bg-white"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition"
              >
                <span className="flex items-center gap-2 font-medium text-gray-700">
                  {section.icon}
                  {section.title}
                </span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-gray-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                )}
              </button>

              {isExpanded && (
                <div className="p-4 border-t border-gray-200">
                  <Component />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
