'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const ClassicTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications, projects } = cv;
  const primaryColor = colors?.primary || '#1f2937';

  return (
    <div className="p-8 font-serif text-gray-800 text-sm leading-relaxed">
      {/* Header */}
      <div className="text-center border-b-2 pb-4 mb-6" style={{ borderColor: primaryColor }}>
        <h1 className="text-3xl font-bold tracking-wide" style={{ color: primaryColor }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-lg text-gray-600 mt-1">{personalInfo.jobTitle}</p>
        
        <div className="flex justify-center flex-wrap gap-4 mt-3 text-gray-600 text-xs">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-2 border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>
            Professional Summary
          </h2>
          <p className="text-gray-700">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>
            Professional Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold">{exp.position}</h3>
                <span className="text-gray-500 text-xs italic">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-gray-600 italic">{exp.company}</p>
              <p className="mt-1 text-gray-700">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold">{edu.degree} in {edu.field}</h3>
                <span className="text-gray-500 text-xs italic">{edu.endDate}</span>
              </div>
              <p className="text-gray-600 italic">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-2 border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>
            Skills
          </h2>
          <p className="text-gray-700">{skills.map(s => s.name).join(' • ')}</p>
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-2 border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>
            Languages
          </h2>
          <p className="text-gray-700">
            {languages.map(l => `${l.name} (${l.proficiency})`).join(' • ')}
          </p>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-2 border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>
            Certifications
          </h2>
          {certifications.map((cert) => (
            <p key={cert.id} className="text-gray-700">
              {cert.name} - {cert.issuer} ({cert.date})
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
