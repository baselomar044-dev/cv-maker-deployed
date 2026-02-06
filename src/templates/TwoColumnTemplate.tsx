'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const TwoColumnTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications, projects } = cv;
  const primaryColor = colors?.primary || '#2563eb';
  const accentColor = colors?.accent || '#3b82f6';

  return (
    <div className="flex min-h-full font-sans text-sm">
      {/* Sidebar */}
      <div className="w-1/3 text-white p-6" style={{ backgroundColor: primaryColor }}>
        {/* Photo placeholder */}
        <div className="w-24 h-24 mx-auto bg-white/20 rounded-full mb-4 flex items-center justify-center text-3xl">
          👤
        </div>
        
        <h1 className="text-xl font-bold text-center mb-1">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-center text-sm opacity-90 mb-6">
          {personalInfo.jobTitle}
        </p>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-80">Contact</h2>
          <div className="space-y-2 text-xs">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <span>✉️</span>
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <span>📱</span>
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <span>🔗</span>
                <span className="break-all">{personalInfo.linkedin}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-80">Skills</h2>
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{skill.name}</span>
                  </div>
                  <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full"
                      style={{
                        width: skill.level === 'expert' ? '100%' :
                               skill.level === 'advanced' ? '80%' :
                               skill.level === 'intermediate' ? '60%' : '40%'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-80">Languages</h2>
            <div className="space-y-1 text-xs">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between">
                  <span>{lang.name}</span>
                  <span className="opacity-80">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-80">Certifications</h2>
            <div className="space-y-2 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id}>
                  <p className="font-medium">{cert.name}</p>
                  <p className="opacity-80">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-6 bg-white">
        {/* Summary */}
        {summary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2" style={{ color: primaryColor }}>
              About Me
            </h2>
            <p className="text-gray-700 leading-relaxed">{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3" style={{ color: primaryColor }}>
              Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4 relative pl-4 border-l-2" style={{ borderColor: accentColor }}>
                <div className="absolute w-2 h-2 rounded-full -left-[5px] top-1.5" style={{ backgroundColor: accentColor }} />
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p style={{ color: accentColor }}>{exp.company}</p>
                  </div>
                  <span className="text-gray-500 text-xs">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="mt-1 text-gray-600 text-xs">{exp.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3" style={{ color: primaryColor }}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3 relative pl-4 border-l-2" style={{ borderColor: accentColor }}>
                <div className="absolute w-2 h-2 rounded-full -left-[5px] top-1.5" style={{ backgroundColor: accentColor }} />
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{edu.degree} in {edu.field}</h3>
                    <p style={{ color: accentColor }}>{edu.institution}</p>
                  </div>
                  <span className="text-gray-500 text-xs">{edu.endDate}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3" style={{ color: primaryColor }}>
              Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} className="mb-3">
                <h3 className="font-semibold">{proj.name}</h3>
                <p className="text-gray-600 text-xs">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex gap-1 mt-1 flex-wrap">
                    {proj.technologies.map((tech, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: `${accentColor}20`, color: primaryColor }}>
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
    </div>
  );
};
