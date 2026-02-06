'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const CompactTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications, projects } = cv;
  const primaryColor = colors?.primary || '#059669';
  const accentColor = colors?.accent || '#10b981';

  return (
    <div className="p-6 font-sans text-gray-800 text-xs leading-tight">
      {/* Header */}
      <div className="flex justify-between items-start mb-4 pb-2 border-b-2" style={{ borderColor: primaryColor }}>
        <div>
          <h1 className="text-xl font-bold" style={{ color: primaryColor }}>
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-sm" style={{ color: accentColor }}>{personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-[10px] text-gray-600">
          {personalInfo.email && <p>{personalInfo.email}</p>}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          {personalInfo.location && <p>{personalInfo.location}</p>}
          {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <p className="mb-3 text-gray-700">{summary}</p>
      )}

      <div className="grid grid-cols-3 gap-4">
        {/* Main Content - 2 columns */}
        <div className="col-span-2 space-y-3">
          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-2" style={{ color: primaryColor }}>Experience</h2>
              {experience.map((exp) => (
                <div key={exp.id} className="mb-2">
                  <div className="flex justify-between">
                    <span className="font-semibold">{exp.position}</span>
                    <span className="text-[10px] text-gray-500">{exp.startDate}-{exp.current ? 'Now' : exp.endDate}</span>
                  </div>
                  <p style={{ color: accentColor }}>{exp.company}</p>
                  <p className="text-gray-600 text-[10px] mt-0.5">{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-2" style={{ color: primaryColor }}>Projects</h2>
              {projects.map((proj) => (
                <div key={proj.id} className="mb-2">
                  <span className="font-semibold">{proj.name}</span>
                  <p className="text-gray-600 text-[10px]">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <p className="text-[10px] text-gray-500">Tech: {proj.technologies.join(', ')}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-3">
          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-2" style={{ color: primaryColor }}>Education</h2>
              {education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <p className="font-semibold text-[10px]">{edu.degree}</p>
                  <p className="text-[10px]" style={{ color: accentColor }}>{edu.institution}</p>
                  <p className="text-[10px] text-gray-500">{edu.endDate}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-2" style={{ color: primaryColor }}>Skills</h2>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-1.5 py-0.5 rounded text-[10px]"
                    style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-1" style={{ color: primaryColor }}>Languages</h2>
              {languages.map((lang) => (
                <p key={lang.id} className="text-[10px]">{lang.name} - {lang.proficiency}</p>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase mb-1" style={{ color: primaryColor }}>Certifications</h2>
              {certifications.map((cert) => (
                <p key={cert.id} className="text-[10px]">{cert.name}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
