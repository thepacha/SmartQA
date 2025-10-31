import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';
import { sampleCoachingPlans } from '@/lib/data';
import { GraduationCap, TrendingUp, TrendingDown, Minus, Calendar, Target } from 'lucide-react';

export default function CoachingPage() {
  const activeCoaching = sampleCoachingPlans.filter(p => p.status === 'active');
  const pendingCoaching = sampleCoachingPlans.filter(p => p.status === 'pending');
  const completedCoaching = sampleCoachingPlans.filter(p => p.status === 'completed');

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Coaching Plans</h1>
        <p className="text-gray-600 mt-1">Monitor and manage agent development programs</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Plans</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{activeCoaching.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Plans</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{pendingCoaching.length}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{completedCoaching.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Coaching Plans */}
      {activeCoaching.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Active Coaching Plans</h2>
          <div className="space-y-4">
            {activeCoaching.map((plan) => (
              <Card key={plan.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">
                          {plan.agentName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{plan.agentName}</h3>
                        <p className="text-sm text-gray-600">Agent ID: {plan.agentId}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Recent Score</p>
                        <p className={`text-2xl font-bold ${
                          plan.recentScore >= 80 ? 'text-green-600' :
                          plan.recentScore >= 60 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {plan.recentScore}%
                        </p>
                      </div>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        plan.trend === 'improving' ? 'bg-green-100' :
                        plan.trend === 'declining' ? 'bg-red-100' :
                        'bg-gray-100'
                      }`}>
                        {plan.trend === 'improving' ? (
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        ) : plan.trend === 'declining' ? (
                          <TrendingDown className="w-5 h-5 text-red-600" />
                        ) : (
                          <Minus className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Focus Areas */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Focus Areas</h4>
                    <div className="flex flex-wrap gap-2">
                      {plan.focusAreas.map((area, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-700">Progress</h4>
                      <span className="text-sm text-gray-600">
                        {plan.sessionsCompleted} of {plan.totalSessions} sessions
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${(plan.sessionsCompleted / plan.totalSessions) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Next Session */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      Next session: <span className="font-medium text-gray-900 ml-1">{plan.nextSession}</span>
                    </div>
                    <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Pending Coaching Plans */}
      {pendingCoaching.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pending Coaching Plans</h2>
          <div className="space-y-4">
            {pendingCoaching.map((plan) => (
              <Card key={plan.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-yellow-700">
                          {plan.agentName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{plan.agentName}</h3>
                        <p className="text-sm text-gray-600 mb-2">Agent ID: {plan.agentId}</p>
                        <div className="flex flex-wrap gap-2">
                          {plan.focusAreas.map((area, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-medium rounded-full"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right mr-4">
                        <p className="text-sm text-gray-600">Recent Score</p>
                        <p className={`text-2xl font-bold ${
                          plan.recentScore >= 80 ? 'text-green-600' :
                          plan.recentScore >= 60 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {plan.recentScore}%
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
                        Start Plan
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Completed Coaching Plans */}
      {completedCoaching.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Completed Coaching Plans</h2>
          <div className="space-y-4">
            {completedCoaching.map((plan) => (
              <Card key={plan.id} className="hover:shadow-lg transition-shadow bg-gray-50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-green-700">
                          {plan.agentName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-lg font-semibold text-gray-900">{plan.agentName}</h3>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                            COMPLETED
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Agent ID: {plan.agentId}</p>
                        <div className="flex flex-wrap gap-2">
                          {plan.focusAreas.map((area, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-full"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Final Score</p>
                      <p className="text-2xl font-bold text-green-600">{plan.recentScore}%</p>
                      <div className="flex items-center justify-end mt-1 text-sm text-green-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>Improved</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {sampleCoachingPlans.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <GraduationCap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No coaching plans yet</h3>
            <p className="text-gray-600">Coaching plans will appear here based on QA results</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
