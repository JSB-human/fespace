import React from "react";
import { PROJECTS } from "@/constants";
import { Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-emerald-600 font-semibold tracking-wide uppercase mb-2">
              Portfolios
            </h2>
            <p className="text-3xl md:text-4xl font-bold text-slate-900">
              주요 사업 수행 실적
            </p>
          </div>
          <Link
            href="/company"
            className="text-emerald-700 font-semibold flex items-center gap-2 hover:underline"
          >
            모든 실적 보기 <ExternalLink className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors line-clamp-2">
                  {project.title}
                </h3>
                <div className="flex items-center text-slate-400 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  {project.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
