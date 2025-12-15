import React from 'react';
import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fetchProjects } from './api';
import StatsCard from './components/StatsCard';
import { LayoutDashboard, Wallet, Hammer, Loader2 } from 'lucide-react';

const queryClient = new QueryClient();

function Dashboard() {
  const { data: projects, isLoading, isError } = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
  });

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div>;
  if (isError) return <div className="text-red-500 text-center mt-10">Failed to load data. Is Django running?</div>;

  // Calculate simple stats
  const totalBudget = projects.reduce((acc, curr) => acc + parseFloat(curr.budget), 0);
  const activeCount = projects.filter(p => p.status === 'in_progress').length;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">SiteFlow Dashboard</h1>
        <p className="text-gray-500">Overview of your construction projects</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard 
          title="Total Pipeline Value" 
          value={`$${totalBudget.toLocaleString()}`} 
          icon={Wallet} 
          color="bg-green-500" 
        />
        <StatsCard 
          title="Active Sites" 
          value={activeCount} 
          icon={Hammer} 
          color="bg-blue-500" 
        />
        <StatsCard 
          title="Total Projects" 
          value={projects.length} 
          icon={LayoutDashboard} 
          color="bg-purple-500" 
        />
      </div>

      {/* Project Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Recent Projects</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Project Name</th>
              <th className="px-6 py-3">Client</th>
              <th className="px-6 py-3">Budget</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {projects.map((project) => (
              <tr key={project.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{project.title}</td>
                <td className="px-6 py-4 text-gray-600">{project.client_name}</td>
                <td className="px-6 py-4 text-gray-600">${parseFloat(project.budget).toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium 
                    ${project.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 
                      project.status === 'completed' ? 'bg-green-100 text-green-800' : 
                      'bg-gray-100 text-gray-800'}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Wrap App in Provider
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
}