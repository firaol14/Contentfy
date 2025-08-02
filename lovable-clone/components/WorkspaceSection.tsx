'use client';

import { Project } from '@/types';

const workspaceProjects: Project[] = [
  {
    id: '1',
    name: 'gentle-ai-website',
    lastEdited: '2 hours ago'
  },
  {
    id: '2',
    name: 'portfolio-v2',
    lastEdited: '1 day ago'
  },
  {
    id: '3',
    name: 'ecommerce-dashboard',
    lastEdited: '3 days ago'
  },
  {
    id: '4',
    name: 'blog-platform',
    lastEdited: '1 week ago'
  }
];

export default function WorkspaceSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            My Lovable's Workspace
          </h2>
          <button className="btn-secondary">
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {workspaceProjects.map((project) => (
            <div key={project.id} className="card cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Last edited {project.lastEdited}
                  </p>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
              <div className="flex gap-2">
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  Edit
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-700">
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
