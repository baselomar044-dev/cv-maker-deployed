'use client';

import { CVData, CustomColors, defaultColors } from '@/types/cv';

interface Props {
  cv: CVData;
  colors?: CustomColors;
}

export const ElegantTemplate: React.FC<Props> = ({ cv, colors = defaultColors }) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications } = cv;
  const primaryColor = colors?.primary || '#78716c';
  const accentColor = colors?.accent || '#a8a29e';

  return (
    <div className="p-10 font-serif text-gray-700 text-sm leading-relaxed">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-light tracking-widest" style={{ color: primaryColor }}>
          {personalInfo.fullName?.toUpperCase() || 'YOUR NAME'}
        </h1>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="w-12 h-px" style={{ backgroundColor: accentColor }} />
          <p className="text-sm tracking-wide" style={{ color: accentColor }}>{personalInfo.jobTitle}</p>
          <span className="w-12 h-px" style={{ backgroundColor: accentColor }} />
        </div>
        
        <div className="flex justify-center gap-6 mt-4 text-xs text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <p className="italic text-gray-600 leading-relaxed">"{summary}"</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-center text-sm tracking-widest uppercase mb-4 pb-2 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
            Professional Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{exp.position}</h3>
                <span className="text-xs italic text-gray-500">
                  {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="italic" style={{ color: accentColor }}>{exp.company}</p>
              <p className="mt-2 text-gray-600">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-center text-sm tracking-widest uppercase mb-4 pb-2 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3 text-center">
              <h3 className="font-semibold">{edu.degree} in {edu.field}</h3>
              <p className="italic" style={{ color: accentColor }}>{edu.institution}</p>
              <p className="text-xs text-gray-500">{edu.endDate}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills & Languages */}
      <div className="grid grid-cols-2 gap-8">
        {skills.length > 0 && (
          <div>
            <h2 className="text-center text-sm tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
              Expertise
            </h2>
            <p className="text-center text-gray-600 text-xs">
              {skills.map(s => s.name).join(' • ')}
            </p>
          </div>
        )}
        
        {languages.length > 0 && (
          <div>
            <h2 className="text-center text-sm tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
              Languages
            </h2>
            <p className="text-center text-gray-600 text-xs">
              {languages.map(l => `${l.name} (${l.proficiency})`).join(' • ')}
            </p>
          </div>
        )}
      </div>

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mt-8">
          <h2 className="text-center text-sm tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: primaryColor, borderColor: accentColor }}>
            Certifications
          </h2>
          <div className="text-center">
            {certifications.map((cert) => (
              <p key={cert.id} className="text-xs text-gray-600">
                {cert.name} — {cert.issuer} ({cert.date})
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
