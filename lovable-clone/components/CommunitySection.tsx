'use client';

import { Project } from '@/types';

const communityProjects: Project[] = [
  {
    id: '1',
    name: 'AI Chat Assistant',
    lastEdited: '5 hours ago',
    tags: ['AI', 'Chat', 'Bot'],
    remixes: 234,
    isCommunity: true
  },
  {
    id: '2',
    name: 'Task Management App',
    lastEdited: '1 day ago',
    tags: ['Productivity', 'Kanban'],
    remixes: 156,
    isCommunity: true
  },
  {
    id: '3',
    name: 'Weather Dashboard',
    lastEdited: '2 days ago',
    tags: ['Weather', 'Dashboard', 'API'],
    remixes: 89,
    isCommunity: true
  },
  {
    id: '4',
    name: 'Social Media Scheduler',
    lastEdited: '3 days ago',
    tags: ['Social Media', 'Automation'],
    remixes: 67,
    isCommunity: true
  },
  {
    id: '5',
    name: 'Recipe Finder',
    lastEdited: '4 days ago',
    tags: ['Food', 'Search', 'Database'],
    remixes: 45,
    isCommunity: true
  },
  {
    id: '6',
    name: 'Expense Tracker',
    lastEdited: '5 days ago',
    tags: ['Finance', 'Charts'],
    remixes: 123,
    isCommunity: true
  }
];

export default function CommunitySection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            From the Community
          </h2>
          <button className="btn-secondary">
            Explore more
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communityProjects.map((project) => (
            <div key={project.id} className="card cursor-pointer group">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-500">
                  Last edited {project.lastEdited}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  <span>{project.remixes} Remixes</span>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  Remix
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
