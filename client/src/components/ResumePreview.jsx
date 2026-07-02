const ResumePreview = ({ resume, previewRef }) => {
  const { personalInfo, summary, education, experience, projects, skills, certifications } =
    resume;

  return (
    <div
      ref={previewRef}
      id="resume-preview"
      className="mx-auto w-full max-w-[210mm] bg-white p-8 text-sm text-gray-800 shadow-sm"
      style={{ minHeight: '297mm' }}
    >
      {/* Header - Name and Contact */}
      <div className="border-b border-gray-300 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.targetRole && (
          <p className="mt-1 text-base text-gray-600">{personalInfo.targetRole}</p>
        )}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-blue-600">
              LinkedIn
            </a>
          )}
          {personalInfo.github && (
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-blue-600">
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <section className="mt-4">
          <h2 className="border-b border-gray-200 pb-1 text-sm font-bold uppercase tracking-wide">
            Summary
          </h2>
          <p className="mt-2 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills?.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-gray-200 pb-1 text-sm font-bold uppercase tracking-wide">
            Skills
          </h2>
          <p className="mt-2">{skills.filter(Boolean).join(' • ')}</p>
        </section>
      )}

      {/* Experience */}
      {experience?.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-gray-200 pb-1 text-sm font-bold uppercase tracking-wide">
            Experience
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mt-3">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-semibold">{exp.role || 'Role'}</p>
                <p className="text-xs text-gray-500">
                  {exp.startDate} {exp.endDate && `- ${exp.endDate}`}
                </p>
              </div>
              <p className="text-gray-600">{exp.company}</p>
              {exp.bullets?.length > 0 && (
                <ul className="mt-1 list-inside list-disc space-y-0.5">
                  {exp.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects?.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-gray-200 pb-1 text-sm font-bold uppercase tracking-wide">
            Projects
          </h2>
          {projects.map((project, index) => (
            <div key={index} className="mt-3">
              <p className="font-semibold">{project.name || 'Project Name'}</p>
              {project.techStack && (
                <p className="text-xs text-gray-500">{project.techStack}</p>
              )}
              {project.description && <p className="mt-1">{project.description}</p>}
              {project.bullets?.length > 0 && (
                <ul className="mt-1 list-inside list-disc space-y-0.5">
                  {project.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education?.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-gray-200 pb-1 text-sm font-bold uppercase tracking-wide">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mt-3">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-semibold">{edu.school || 'School'}</p>
                <p className="text-xs text-gray-500">
                  {edu.startDate} {edu.endDate && `- ${edu.endDate}`}
                </p>
              </div>
              <p className="text-gray-600">
                {edu.degree} {edu.field && `in ${edu.field}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications?.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-gray-200 pb-1 text-sm font-bold uppercase tracking-wide">
            Certifications
          </h2>
          {certifications.map((cert, index) => (
            <div key={index} className="mt-2 flex flex-wrap justify-between gap-2">
              <p>
                <span className="font-semibold">{cert.name}</span>
                {cert.issuer && ` - ${cert.issuer}`}
              </p>
              {cert.date && <p className="text-xs text-gray-500">{cert.date}</p>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default ResumePreview;
