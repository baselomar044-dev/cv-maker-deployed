'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const MinimalTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages } = cv;
  const primaryColor = colors?.primary || '#374151';

  return (
    <div className="p-10 font-sans text-gray-700 text-sm leading-relaxed">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-wide" style={{ color: primaryColor }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-gray-500 mt-1">{personalInfo.jobTitle}</p>
        
        <div className="flex gap-6 mt-4 text-xs text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-8">
          <p className="text-gray-600 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: primaryColor }}>
            Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex justify-between">
                <span className="font-medium">{exp.position}</span>
                <span className="text-xs text-gray-400">
                  {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-gray-500 text-xs">{exp.company}</p>
              <p className="mt-2 text-gray-600">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: primaryColor }}>
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between">
                <span className="font-medium">{edu.degree} in {edu.field}</span>
                <span className="text-xs text-gray-400">{edu.endDate}</span>
              </div>
              <p className="text-gray-500 text-xs">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills & Languages */}
      <div className="flex gap-12">
        {skills.length > 0 && (
          <div>
            <h2 className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: primaryColor }}>
              Skills
            </h2>
            <p className="text-gray-600 text-xs">{skills.map(s => s.name).join(', ')}</p>
          </div>
        )}
        
        {languages.length > 0 && (
          <div>
            <h2 className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: primaryColor }}>
              Languages
            </h2>
            <p className="text-gray-600 text-xs">{languages.map(l => l.name).join(', ')}</p>
          </div>
        )}
      </div>
    </div>
  );
};
