'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const CreativeTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, projects } = cv;
  const primaryColor = colors?.primary || '#7c3aed';
  const accentColor = colors?.accent || '#a855f7';

  return (
    <div className="min-h-full font-sans text-sm">
      {/* Header with gradient */}
      <div 
        className="p-8 text-white"
        style={{ background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)` }}
      >
        <h1 className="text-3xl font-bold">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-xl mt-1 opacity-90">{personalInfo.jobTitle}</p>
        
        <div className="flex flex-wrap gap-4 mt-4 text-xs opacity-90">
          {personalInfo.email && <span>✉️ {personalInfo.email}</span>}
          {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo.location && <span>📍 {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {summary && (
          <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: `${primaryColor}10` }}>
            <p className="text-gray-700 leading-relaxed italic">"{summary}"</p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="col-span-2 space-y-6">
            {/* Experience */}
            {experience.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: primaryColor }}>
                  <span className="w-8 h-8 rounded-full text-white flex items-center justify-center text-sm" style={{ backgroundColor: primaryColor }}>💼</span>
                  Experience
                </h2>
                {experience.map((exp) => (
                  <div key={exp.id} className="mb-4 ml-10 relative">
                    <div className="absolute -left-6 top-0 w-3 h-3 rounded-full" style={{ backgroundColor: accentColor }} />
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p style={{ color: primaryColor }}>{exp.company}</p>
                    <p className="text-xs text-gray-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                    <p className="mt-1 text-gray-600">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: primaryColor }}>
                  <span className="w-8 h-8 rounded-full text-white flex items-center justify-center text-sm" style={{ backgroundColor: primaryColor }}>🚀</span>
                  Projects
                </h2>
                {projects.map((proj) => (
                  <div key={proj.id} className="mb-3 ml-10 p-3 rounded-lg bg-gray-50">
                    <h3 className="font-semibold">{proj.name}</h3>
                    <p className="text-gray-600 text-xs mt-1">{proj.description}</p>
                    {proj.technologies.length > 0 && (
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {proj.technologies.map((tech, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: accentColor }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Education */}
            {education.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: primaryColor }}>
                  <span>🎓</span> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} className="mb-3">
                    <h3 className="font-semibold text-xs">{edu.degree}</h3>
                    <p className="text-xs" style={{ color: primaryColor }}>{edu.institution}</p>
                    <p className="text-xs text-gray-500">{edu.endDate}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: primaryColor }}>
                  <span>⚡</span> Skills
                </h2>
                <div className="flex flex-wrap gap-1">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-2 py-1 rounded text-xs"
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
                <h2 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: primaryColor }}>
                  <span>🌍</span> Languages
                </h2>
                {languages.map((lang) => (
                  <div key={lang.id} className="mb-2">
                    <div className="flex justify-between text-xs">
                      <span>{lang.name}</span>
                      <span className="text-gray-500">{lang.proficiency}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
