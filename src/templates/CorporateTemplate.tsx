'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const CorporateTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications } = cv;
  const primaryColor = colors?.primary || '#1e3a5f';
  const accentColor = colors?.accent || '#2563eb';

  return (
    <div className="p-8 font-sans text-gray-800 text-sm" style={{ borderTop: `8px solid ${primaryColor}` }}>
      {/* Header */}
      <div className="flex justify-between items-start mb-6 pb-4 border-b-2" style={{ borderColor: accentColor }}>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: primaryColor }}>
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-lg" style={{ color: accentColor }}>{personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-xs text-gray-600">
          {personalInfo.email && <p>{personalInfo.email}</p>}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          {personalInfo.location && <p>{personalInfo.location}</p>}
          {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wide mb-2 pb-1 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
            Executive Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wide mb-3 pb-1 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
            Professional Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold">{exp.position}</h3>
                  <p style={{ color: accentColor }}>{exp.company}</p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="mt-1 text-gray-600">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide mb-3 pb-1 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <h3 className="font-bold text-xs">{edu.degree} in {edu.field}</h3>
                <p className="text-xs" style={{ color: accentColor }}>{edu.institution}</p>
                <p className="text-xs text-gray-500">{edu.endDate}</p>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide mb-3 pb-1 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
              Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} className="mb-2">
                <p className="font-bold text-xs">{cert.name}</p>
                <p className="text-xs text-gray-500">{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skills & Languages */}
      <div className="mt-6 grid grid-cols-2 gap-6">
        {skills.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide mb-2 pb-1 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
              Core Competencies
            </h2>
            <div className="flex flex-wrap gap-1">
              {skills.map((skill) => (
                <span key={skill.id} className="text-xs px-2 py-1 rounded" style={{ backgroundColor: `${primaryColor}10`, color: primaryColor }}>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {languages.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide mb-2 pb-1 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
              Languages
            </h2>
            <p className="text-xs text-gray-700">{languages.map(l => `${l.name} (${l.proficiency})`).join(' • ')}</p>
          </div>
        )}
      </div>
    </div>
  );
};
