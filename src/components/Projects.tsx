import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FolderGit2, Github, ExternalLink, Star, Code, Loader2, Sparkles } from 'lucide-react';
import { fallbackProjects } from '../data/portfolioData';
import { Project } from '../types';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchGitHubProjects = async () => {
      try {
        const response = await fetch('https://api.github.com/users/coderajay391/repos?sort=updated&per_page=6');
        if (!response.ok) {
          throw new Error('Failed to fetch github repos');
        }
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const formatted: Project[] = data.map((repo: any) => ({
            id: repo.id.toString(),
            name: repo.name,
            description: repo.description || 'A modern web application developed with clean code architecture.',
            html_url: repo.html_url,
            homepage: repo.homepage,
            stargazers_count: repo.stargazers_count || 0,
            language: repo.language || 'JavaScript',
            topics: repo.topics || ['react', 'fullstack'],
            updated_at: repo.updated_at,
          }));
          setProjects(formatted);
        }
      } catch {
        setError(true);
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubProjects();
  }, []);

  return (
    <section id="projects" className="py-24 bg-[#070913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Explore my public repositories and development projects fetched directly from GitHub.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-4" />
            <p className="text-slate-400 font-mono text-sm">Fetching GitHub repositories...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-md flex flex-col justify-between group hover:border-cyan-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400 group-hover:rotate-6 transition-transform">
                      <Code className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-3">
                      {project.stargazers_count > 0 && (
                        <span className="flex items-center gap-1 text-xs font-mono text-amber-400 bg-amber-950/40 px-2.5 py-1 rounded-full border border-amber-800/50">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {project.stargazers_count}
                        </span>
                      )}
                      {project.language && (
                        <span className="text-xs font-mono text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-800/60">
                          {project.language}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.topics && project.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="text-xs font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <a
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-800 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>

                  {project.homepage && (
                    <a
                      href={project.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold hover:from-cyan-400 hover:to-blue-500 shadow-md transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center mt-8 text-xs font-mono text-slate-500">
            Note: Displaying curated project showcases. Visit GitHub directly for full activity.
          </div>
        )}

      </div>
    </section>
  );
}
