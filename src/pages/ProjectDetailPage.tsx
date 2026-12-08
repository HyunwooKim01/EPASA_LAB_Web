import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Landmark, CheckCircle2, ChevronRight } from 'lucide-react';
import { Member, NewsItem, Project } from '../types/lab';
import { toSrc, newsTypeOf } from '../utils/news';
import { StatusBadge } from '../components/ProjectsSection';
import NewsBadge from '../components/NewsBadge';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-navy mb-4 pb-2 border-b border-slate-200">{title}</h2>
      {children}
    </section>
  );
}

const Paragraph = ({ text }: { text: string }) => (
  <p className="text-slate-700 leading-relaxed whitespace-pre-line">{text}</p>
);

/** /projects/:id : 과제 상세 페이지 */
export default function ProjectDetailPage({
  projects,
  members,
  news,
}: {
  projects: Project[];
  members: Member[];
  news: NewsItem[];
}) {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = projects.find((p) => p.id === id);
  if (!project) return <Navigate to="/projects" replace />;

  const team = (project.memberIds ?? [])
    .map((mid) => members.find((m) => m.id === mid))
    .filter((m): m is Member => Boolean(m));
  const related = (project.relatedNewsIds ?? [])
    .map((nid) => news.find((n) => n.id === nid))
    .filter((n): n is NewsItem => Boolean(n));

  return (
    <article className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          All Projects
        </Link>

        <div className="mb-4">
          <StatusBadge status={project.status} />
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-navy leading-tight mb-6">{project.title}</h1>

        {(project.program || project.period) && (
          <div className="flex flex-col md:flex-row md:flex-wrap gap-x-8 gap-y-2 mb-6 text-slate-600">
            {project.program && (
              <p className="flex items-start gap-2">
                <Landmark size={18} className="mt-0.5 shrink-0 text-navy" />
                {project.program}
              </p>
            )}
            {project.period && (
              <p className="flex items-center gap-2">
                <CalendarDays size={18} className="shrink-0 text-navy" />
                {project.period}
              </p>
            )}
          </div>
        )}

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}

        {project.image && (
          <img src={toSrc(project.image)} alt={project.title} className="w-full rounded-2xl shadow-sm mb-12" />
        )}

        <Block title="Overview">
          <Paragraph text={project.description} />
        </Block>

        {project.background && (
          <Block title="Background">
            <Paragraph text={project.background} />
          </Block>
        )}

        {project.objective && (
          <Block title="Objective">
            <Paragraph text={project.objective} />
          </Block>
        )}

        {project.tasks && project.tasks.length > 0 && (
          <Block title="Research Tasks">
            <ul className="space-y-3">
              {project.tasks.map((task) => (
                <li key={task} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-navy" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.impact && (
          <Block title="Expected Impact">
            <Paragraph text={project.impact} />
          </Block>
        )}

        {team.length > 0 && (
          <Block title="Team">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {team.map((m) => (
                <Link
                  key={m.id}
                  to={`/members/${m.id}`}
                  className="group flex flex-col items-center text-center p-4 rounded-2xl border border-slate-100 hover:border-navy/20 hover:shadow-md transition-all"
                >
                  <img
                    src={toSrc(m.image)}
                    alt={m.name}
                    className="w-20 h-20 rounded-full object-cover mb-3 bg-slate-100"
                  />
                  <span className="font-semibold text-slate-800 group-hover:text-navy">{m.name}</span>
                  <span className="text-xs text-slate-500">{m.role}</span>
                </Link>
              ))}
            </div>
          </Block>
        )}

        {related.length > 0 && (
          <Block title="Achievements">
            <ul className="divide-y divide-slate-100 border-y border-slate-100">
              {related.map((n) => (
                <li key={n.id}>
                  <Link
                    to={`/news/${n.id}`}
                    className="group flex items-center gap-4 py-4 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <NewsBadge type={newsTypeOf(n)} />
                    <span className="flex-1 min-w-0 text-slate-700 group-hover:text-navy">{n.content}</span>
                    <span className="hidden sm:block text-sm font-mono text-slate-400">{n.date}</span>
                    <ChevronRight size={18} className="shrink-0 text-slate-300 group-hover:text-navy" />
                  </Link>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>
    </article>
  );
}
