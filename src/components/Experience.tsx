import { FaApple } from 'react-icons/fa';
import { LuPlus } from 'react-icons/lu';

const jobs = [
    {
        company: 'Databricks', logo: 'databricks.svg', dates: 'Winter 2027',
        role: 'Incoming Software Engineering Intern', location: 'Mountain View, CA',
        detail: 'Incoming Winter 2027 SWE Intern on the Network Platform team.',
        techStack: ['Scala'],
    },
    {
        company: 'Apple', dates: 'May – Sep 2026', location: 'Vancouver, BC',
        role: 'Software Engineering Intern',
        detail: 'Built developer tools on the SWE Workflow Reliability team.',
        techStack: ['Swift', 'Snowflake'],
    },
    {
        company: 'Microsoft', logo: 'microsoft.svg', dates: 'Jan – Apr 2026', location: 'Vancouver, BC',
        role: 'Software Engineering Intern',
        detail: 'XGTG team at The Coalition.',
        techStack: ['C++', 'Unreal Engine', 'C#', '.NET'],
    },
    {
        company: 'Wello Wallet', logo: 'wello.webp', dates: 'Sep – Dec 2025', location: 'Vancouver, BC',
        role: 'Backend Engineering Intern',
        detail: 'Worked on an OAuth 2.0 server and helped migrate legacy services.',
        techStack: ['Go', 'Java', 'Spring Boot', 'Redis'],
    },
    {
        company: 'CUHK Business School', logo: 'cuhk.webp', dates: 'Jun – Aug 2025', location: 'Vancouver, BC',
        role: 'Software Developer',
        detail: 'Built a multiplayer platform where economics students could explore game theory by playing against each other in real time.',
        techStack: ['React', 'TypeScript', 'Socket.IO', 'Express'],
    },
    {
        company: 'Consign AI', logo: 'consign.webp', dates: 'Feb 2024 – Mar 2025', location: 'Montréal, QC',
        role: 'Software Engineering Intern',
        detail: 'I wrote automation scripts, worked on translation tools, and built a dashboard for clients.',
        techStack: ['JavaScript', 'Python', 'Puppeteer', 'MongoDB'],
    },
];

export default function Experience() {
    return (
        <section className="block-section" id="experience">
            <h2>Where I’ve worked</h2>
            {jobs.map(job => (
                <details key={job.company} className="job">
                    <summary>
                        <span className="logo">
                            {job.logo ? <img src={`/logos/${job.logo}`} alt="" /> : <FaApple aria-hidden />}
                        </span>
                        <span className="position">
                            <strong>{job.company}</strong>
                            <span>{job.dates}</span>
                        </span>
                        <LuPlus className="expand" aria-hidden />
                    </summary>
                    <div className="job-detail">
                        <span>{job.role} · {job.location}</span>
                        <p>{job.detail}</p>
                        <p className="tech-stack">Tech stack: {job.techStack.join(', ') || 'TBD'}</p>
                    </div>
                </details>
            ))}
        </section>
    );
}
