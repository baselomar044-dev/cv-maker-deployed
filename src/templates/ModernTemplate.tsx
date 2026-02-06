'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const ModernTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications, projects } = cv;
  const primaryColor = colors?.primary || defaultColors.primary;
  const accentColor = colors?.accent || defaultColors.accent;

  return (
    <div className="p-8 font-sans text-gray-800 text-sm leading-relaxed">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold" style={{ color: primaryColor }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-lg mt-1" style={{ color: accentColor }}>
          {personalInfo.jobTitle || 'Job Title'}
        </p>
        
        <div className="flex flex-wrap gap-4 mt-3 text-gray-600 text-xs">
          {personalInfo.email && (
            <span>✉️ {personalInfo.email}</span>
          )}
          {personalInfo.phone && (
            <span>📱 {personalInfo.phone}</span>
          )}
          {personalInfo.location && (
            <span>📍 {personalInfo.location}</span>
          )}
          {personalInfo.linkedin && (
            <span>🔗 {personalInfo.linkedin}</span>
          )}
          {personalInfo.website && (
            <span>🌐 {personalInfo.website}</span>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="h-1 mb-6 rounded" style={{ backgroundColor: primaryColor }} />

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: primaryColor }}>
            Professional Summary
          </h2>
          <p className="text-gray-700">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3" style={{ color: primaryColor }}>
            Work Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{exp.position}</h3>
                  <p style={{ color: accentColor }}>{exp.company}</p>
                </div>
                <span className="text-gray-500 text-xs">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="mt-1 text-gray-600">{exp.description}</p>
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="mt-1 list-disc list-inside text-gray-600">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}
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
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{edu.degree} in {edu.field}</h3>
                  <p style={{ color: accentColor }}>{edu.institution}</p>
                </div>
                <span className="text-gray-500 text-xs">
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
              {edu.gpa && <p className="text-gray-600 text-xs mt-1">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: primaryColor }}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="px-3 py-1 rounded-full text-xs text-white"
                style={{ backgroundColor: accentColor }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3" style={{ color: primaryColor }}>
            Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-3">
              <h3 className="font-semibold">{proj.name}</h3>
              <p className="text-gray-600 text-xs">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <div className="flex gap-1 mt-1">
                  {proj.technologies.map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: primaryColor }}>
            Languages
          </h2>
          <div className="flex flex-wrap gap-4">
            {languages.map((lang) => (
              <div key={lang.id} className="text-gray-700">
                <span className="font-medium">{lang.name}</span>
                <span className="text-gray-500 text-xs ml-1">({lang.proficiency})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: primaryColor }}>
            Certifications
          </h2>
          {certifications.map((cert) => (
            <div key={cert.id} className="mb-2">
              <span className="font-medium">{cert.name}</span>
              <span className="text-gray-500 text-xs ml-2">- {cert.issuer} ({cert.date})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
