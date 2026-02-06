'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const BoldTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications } = cv;
  const primaryColor = colors?.primary || '#111827';
  const accentColor = colors?.accent || '#374151';

  return (
    <div className="p-8 font-sans text-gray-800 text-sm">
      {/* Header */}
      <div className="mb-6" style={{ borderBottom: `6px solid ${primaryColor}` }}>
        <h1 className="text-4xl font-black uppercase tracking-tight" style={{ color: primaryColor }}>
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        <p className="text-xl font-bold mt-1" style={{ color: accentColor }}>
          {personalInfo.jobTitle?.toUpperCase()}
        </p>
        
        <div className="flex flex-wrap gap-4 mt-3 mb-4 text-xs">
          {personalInfo.email && <span className="font-medium">{personalInfo.email}</span>}
          {personalInfo.phone && <span className="font-medium">{personalInfo.phone}</span>}
          {personalInfo.location && <span className="font-medium">{personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-lg font-black uppercase mb-2" style={{ color: primaryColor }}>Profile</h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-black uppercase mb-3" style={{ color: primaryColor }}>Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-black text-base">{exp.position.toUpperCase()}</h3>
                <span className="text-xs font-bold" style={{ color: accentColor }}>
                  {exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}
                </span>
              </div>
              <p className="font-bold" style={{ color: accentColor }}>{exp.company}</p>
              <p className="mt-2 text-gray-600">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-black uppercase mb-3" style={{ color: primaryColor }}>Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <h3 className="font-black">{edu.degree.toUpperCase()} IN {edu.field.toUpperCase()}</h3>
              <p className="font-bold" style={{ color: accentColor }}>{edu.institution}</p>
              <p className="text-xs text-gray-500">{edu.endDate}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-black uppercase mb-2" style={{ color: primaryColor }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="px-3 py-1 text-xs font-bold text-white"
                style={{ backgroundColor: primaryColor }}
              >
                {skill.name.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div>
          <h2 className="text-lg font-black uppercase mb-2" style={{ color: primaryColor }}>Languages</h2>
          <p className="font-bold">{languages.map(l => `${l.name} (${l.proficiency})`).join(' • ')}</p>
        </div>
      )}
    </div>
  );
};
