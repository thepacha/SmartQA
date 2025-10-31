import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';
import { sampleScorecards } from '@/lib/data';
import { Plus, Edit, Copy, Trash2, ClipboardList } from 'lucide-react';

export default function ScorecardsPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Scorecards</h1>
          <p className="text-gray-600 mt-1">Manage your QA criteria and rubrics</p>
        </div>
        <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Create Scorecard</span>
        </button>
      </div>

      {/* Scorecards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sampleScorecards.map((scorecard) => (
          <Card key={scorecard.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <ClipboardList className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{scorecard.name}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{scorecard.description}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Categories */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Categories & Criteria</h4>
                <div className="space-y-3">
                  {scorecard.categories.map((category, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3">
                      <p className="font-medium text-gray-900 mb-2">{category.name}</p>
                      <ul className="space-y-1">
                        {category.criteria.map((criterion, criterionIdx) => (
                          <li key={criterionIdx} className="text-sm text-gray-600 flex items-start">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                            {criterion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  <span className="font-medium text-gray-900">{scorecard.usageCount}</span> interactions evaluated
                </div>
                <div className="text-sm text-gray-600">
                  Last modified: {scorecard.lastModified}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 mt-4">
                <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {sampleScorecards.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <ClipboardList className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No scorecards yet</h3>
            <p className="text-gray-600 mb-4">Create your first scorecard to start evaluating interactions</p>
            <button className="inline-flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              <Plus className="w-5 h-5" />
              <span>Create Scorecard</span>
            </button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
