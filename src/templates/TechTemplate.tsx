'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const TechTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications } = cv;
  const primaryColor = colors?.primary || '#10b981';
  const accentColor = colors?.accent || '#34d399';

  return (
    <div className="p-8 font-mono text-sm bg-slate-900 text-gray-100 min-h-full">
      {/* Header */}
      <div className="mb-6">
        <p className="text-gray-500 text-xs">// Personal Information</p>
        <h1 className="text-2xl font-bold" style={{ color: primaryColor }}>
          &gt; {personalInfo.fullName || 'Your Name'}_
        </h1>
        <p className="text-gray-400">{personalInfo.jobTitle}</p>
        
        <div className="mt-3 text-xs text-gray-500 space-y-1">
          {personalInfo.email && <p><span style={{ color: accentColor }}>email:</span> "{personalInfo.email}"</p>}
          {personalInfo.phone && <p><span style={{ color: accentColor }}>phone:</span> "{personalInfo.phone}"</p>}
          {personalInfo.location && <p><span style={{ color: accentColor }}>location:</span> "{personalInfo.location}"</p>}
          {personalInfo.linkedin && <p><span style={{ color: accentColor }}>linkedin:</span> "{personalInfo.linkedin}"</p>}
          {personalInfo.website && <p><span style={{ color: accentColor }}>website:</span> "{personalInfo.website}"</p>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <p className="text-gray-500 text-xs">// About</p>
          <p className="text-gray-300 leading-relaxed pl-4 border-l-2" style={{ borderColor: primaryColor }}>
            {summary}
          </p>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <p className="text-gray-500 text-xs">// Tech Stack</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="px-2 py-1 rounded text-xs border"
                style={{ borderColor: primaryColor, color: primaryColor }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <p className="text-gray-500 text-xs">// Work Experience</p>
          {experience.map((exp, i) => (
            <div key={exp.id} className="mt-3 pl-4 border-l" style={{ borderColor: i === 0 ? primaryColor : '#334155' }}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold" style={{ color: primaryColor }}>{exp.position}</h3>
                  <p className="text-gray-400 text-xs">@ {exp.company}</p>
                </div>
                <span className="text-xs text-gray-600">
                  [{exp.startDate} → {exp.current ? 'present' : exp.endDate}]
                </span>
              </div>
              <p className="mt-1 text-gray-400 text-xs">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <p className="text-gray-500 text-xs">// Projects</p>
          {projects.map((proj) => (
            <div key={proj.id} className="mt-3 p-3 bg-slate-800 rounded">
              <h3 className="font-bold" style={{ color: accentColor }}>&gt; {proj.name}</h3>
              <p className="text-gray-400 text-xs mt-1">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <p className="text-xs mt-2 text-gray-500">
                  <span style={{ color: primaryColor }}>stack:</span> [{proj.technologies.join(', ')}]
                </p>
              )}
              {proj.url && (
                <p className="text-xs mt-1 text-gray-500">
                  <span style={{ color: primaryColor }}>url:</span> {proj.url}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <p className="text-gray-500 text-xs">// Education</p>
          {education.map((edu) => (
            <div key={edu.id} className="mt-2 pl-4">
              <p><span style={{ color: primaryColor }}>{edu.degree}</span> in {edu.field}</p>
              <p className="text-xs text-gray-500">{edu.institution} • {edu.endDate}</p>
            </div>
          ))}
        </div>
      )}

      {/* Certifications & Languages */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        {certifications.length > 0 && (
          <div>
            <p className="text-gray-500">// Certifications</p>
            {certifications.map((cert) => (
              <p key={cert.id} className="mt-1 text-gray-400">• {cert.name}</p>
            ))}
          </div>
        )}
        {languages.length > 0 && (
          <div>
            <p className="text-gray-500">// Languages</p>
            {languages.map((lang) => (
              <p key={lang.id} className="mt-1 text-gray-400">• {lang.name}: {lang.proficiency}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
