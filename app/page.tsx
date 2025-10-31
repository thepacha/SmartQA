import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';
import { sampleInteractions, sampleCoachingPlans } from '@/lib/data';
import { TrendingUp, TrendingDown, MessageSquare, Users, CheckCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  // Calculate KPIs
  const totalInteractions = sampleInteractions.length;
  const passedInteractions = sampleInteractions.filter(i => i.status === 'passed').length;
  const failedInteractions = sampleInteractions.filter(i => i.status === 'failed').length;
  const averageScore = Math.round(
    sampleInteractions.reduce((sum, i) => sum + i.overallScore, 0) / totalInteractions
  );
  const activeCoachingPlans = sampleCoachingPlans.filter(p => p.status === 'active').length;
  const passRate = Math.round((passedInteractions / totalInteractions) * 100);

  const recentInteractions = sampleInteractions.slice(0, 5);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your QA performance overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Interactions */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Interactions</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalInteractions}</p>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>12% from last week</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Average Score */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{averageScore}%</p>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>5% from last week</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pass Rate */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pass Rate</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{passRate}%</p>
                <div className="flex items-center mt-2 text-sm text-red-600">
                  <TrendingDown className="w-4 h-4 mr-1" />
                  <span>3% from last week</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Coaching */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Coaching</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{activeCoachingPlans}</p>
                <div className="flex items-center mt-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-1" />
                  <span>agents enrolled</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Interactions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Interactions</CardTitle>
            <Link
              href="/interactions"
              className="text-sm text-primary hover:text-primary/80 font-medium"
            >
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentInteractions.map((interaction) => (
              <Link
                key={interaction.id}
                href={`/interactions/${interaction.id}`}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-2 h-2 rounded-full ${
                    interaction.status === 'passed' ? 'bg-green-500' :
                    interaction.status === 'failed' ? 'bg-red-500' :
                    'bg-yellow-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{interaction.customerName}</p>
                    <p className="text-sm text-gray-600">
                      {interaction.agentName} • {interaction.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{interaction.date}</p>
                    <p className="text-sm text-gray-600">{interaction.duration}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    interaction.status === 'passed' ? 'bg-green-100 text-green-700' :
                    interaction.status === 'failed' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {interaction.overallScore}%
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
