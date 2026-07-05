const cleanUrl = (url = '') => {
  if (!url) return '';
  return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
};

const ResumePreview = ({ resume, previewRef }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    projects = [],
    skills = [],
    skillCategories = {},
    achievements = [],
  } = resume;

  const languages = skillCategories?.languages || '';
  const development = skillCategories?.development || skills?.filter(Boolean).join(', ');
  const coursework = skillCategories?.coursework || '';

  const SectionTitle = ({ children }) => (
    <h2 className="mt-3 border-b border-black text-[15px] font-bold uppercase leading-tight tracking-wide text-black">
      {children}
    </h2>
  );

  const dateRange = (start, end) => [start, end].filter(Boolean).join(' -- ');

  return (
    <div
      ref={previewRef}
      id="resume-preview"
      className="mx-auto w-full max-w-[210mm] bg-white px-7 py-5 text-[13px] leading-[1.17] text-black shadow-sm"
      style={{ minHeight: '297mm', fontFamily: 'Calibri, Carlito, Arial, sans-serif' }}
    >
      <header className="text-center">
        <h1 className="text-[28px] font-normal uppercase leading-none tracking-wide">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] text-black">
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <a className="underline" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>}
          {personalInfo.linkedin && <a className="underline" href={cleanUrl(personalInfo.linkedin)} target="_blank" rel="noreferrer">LinkedIn</a>}
          {personalInfo.github && <a className="underline" href={cleanUrl(personalInfo.github)} target="_blank" rel="noreferrer">GitHub</a>}
          {personalInfo.portfolio && <a className="underline" href={cleanUrl(personalInfo.portfolio)} target="_blank" rel="noreferrer">Portfolio</a>}
        </div>
      </header>

      {education?.filter((edu) => edu?.school || edu?.degree).length > 0 && (
        <section>
          <SectionTitle>Education</SectionTitle>
          {education.filter((edu) => edu?.school || edu?.degree).map((edu, index) => (
            <div key={index} className="mt-1">
              <div className="flex justify-between gap-4 font-bold">
                <p>{edu.school || 'Institute Name'}</p>
                <p className="text-right">{edu.location || ''}</p>
              </div>
              <div className="flex justify-between gap-4 italic">
                <p>
                  {edu.degree || 'Degree'}{edu.field ? ` - ${edu.field}` : ''}{edu.cgpa ? ` - CGPA - ${edu.cgpa}` : ''}
                </p>
                <p className="min-w-fit text-right font-bold italic">{dateRange(edu.startDate, edu.endDate)}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {experience?.filter((exp) => exp?.role || exp?.company || exp?.bullets?.some(Boolean)).length > 0 && (
        <section>
          <SectionTitle>Experience</SectionTitle>
          {experience.filter((exp) => exp?.role || exp?.company || exp?.bullets?.some(Boolean)).map((exp, index) => (
            <div key={index} className="mt-1.5">
              <div className="flex justify-between gap-4 font-bold">
                <p>{exp.role || 'Role'}{exp.company ? ` | ${exp.company}` : ''}</p>
                <p className="min-w-fit text-right text-[12px]">{dateRange(exp.startDate, exp.endDate)}</p>
              </div>
              {exp.location && <p className="italic">{exp.location}</p>}
              {exp.bullets?.filter(Boolean).length > 0 && (
                <ul className="ml-5 list-disc space-y-0.5">
                  {exp.bullets.filter(Boolean).map((bullet, i) => <li key={i}>{bullet}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {projects?.filter((project) => project?.name || project?.bullets?.some(Boolean)).length > 0 && (
        <section>
          <SectionTitle>Projects</SectionTitle>
          {projects.filter((project) => project?.name || project?.bullets?.some(Boolean)).map((project, index) => (
            <div key={index} className="mt-1.5">
              <div className="flex justify-between gap-4">
                <p className="font-bold">
                  {project.name || 'Project Name'}
                  {project.github && <> {' | '}<a className="text-[11px] font-bold underline" href={cleanUrl(project.github)} target="_blank" rel="noreferrer">GitHub</a></>}
                  {project.live && <> {' | '}<a className="text-[11px] font-bold underline" href={cleanUrl(project.live)} target="_blank" rel="noreferrer">Live Link</a></>}
                </p>
                <p className="min-w-fit text-right text-[12px] font-bold">{project.date || ''}</p>
              </div>
              {project.bullets?.filter(Boolean).length > 0 && (
                <ul className="ml-5 list-disc space-y-0.5">
                  {project.bullets.filter(Boolean).map((bullet, i) => <li key={i}>{bullet}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {(languages || development || coursework) && (
        <section>
          <SectionTitle>Skills</SectionTitle>
          <div className="mt-1 space-y-1">
            {languages && <p><span className="font-bold">Languages:</span> {languages}</p>}
            {development && <p><span className="font-bold">Development:</span> {development}</p>}
            {coursework && <p><span className="font-bold">Coursework:</span> {coursework}</p>}
          </div>
        </section>
      )}

      {achievements?.filter(Boolean).length > 0 && (
        <section>
          <SectionTitle>Achievements</SectionTitle>
          <ul className="ml-5 mt-1 list-disc space-y-0.5">
            {achievements.filter(Boolean).map((achievement, index) => <li key={index}>{achievement}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ResumePreview;
