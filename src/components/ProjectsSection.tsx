// src/components/ProjectsSection.tsx
import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Landmark } from 'lucide-react';
import { Project } from '../types/lab';
import { toSrc } from '../utils/news';

export function StatusBadge({ status }: { status: Project['status'] }) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
        status === 'ongoing' ? 'bg-blue-500 text-white' : 'bg-slate-500 text-white'
      }`}
    >
      {status === 'ongoing' ? 'Ongoing' : 'Completed'}
    </span>
  );
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  // 진행 중 과제를 먼저 보여줍니다.
  const sorted = [...projects].sort((a, b) =>
    a.status === b.status ? 0 : a.status === 'ongoing' ? -1 : 1
  );

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-5">Research Projects</h2>
          <div className="w-24 h-1 bg-navy mx-auto mb-6" />
          <p className="max-w-3xl mx-auto text-slate-600 text-lg">
            Explore the ongoing and completed research projects at EPASA LAB.
          </p>
        </div>

        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {sorted.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/projects/${project.id}`}
                  className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl hover:border-navy/20 transition-all group flex flex-col h-full"
                >
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute top-4 right-4 z-10">
                      <StatusBadge status={project.status} />
                    </div>
                    <img
                      src={toSrc(project.image)}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-800 mb-4 leading-snug">{project.title}</h3>

                    {(project.program || project.period) && (
                      <div className="space-y-1.5 mb-4 text-sm text-slate-500">
                        {project.program && (
                          <p className="flex items-start gap-2">
                            <Landmark size={16} className="mt-0.5 shrink-0 text-navy" />
                            {project.program}
                          </p>
                        )}
                        {project.period && (
                          <p className="flex items-center gap-2">
                            <CalendarDays size={16} className="shrink-0 text-navy" />
                            {project.period}
                          </p>
                        )}
                      </div>
                    )}

                    <p className="text-slate-600 leading-relaxed mb-6 flex-grow">{project.description}</p>

                    {project.tags && project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <span className="inline-flex items-center gap-1 text-navy font-semibold">
                      View details
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 text-lg">등록된 프로젝트가 없습니다.</p>
          </div>
        )}
      </div>
    </section>
  );
}
