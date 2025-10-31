'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';
import { sampleInteractions, type ScorecardItem } from '@/lib/data';
import { ArrowLeft, Phone, MessageSquare, CheckCircle, XCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function InteractionDetailPage() {
  const params = useParams();
  const interaction = sampleInteractions.find(i => i.id === params.id);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [overrides, setOverrides] = useState<Record<string, 'pass' | 'fail' | 'na'>>({});

  if (!interaction) {
    return (
      <div className="p-8">
        <Card>
          <CardContent className="py-12 text-center">
            <h3 className="text-lg font-medium text-gray-900">Interaction not found</h3>
          </CardContent>
        </Card>
      </div>
    );
  }

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const handleOverride = (itemId: string, value: 'pass' | 'fail' | 'na') => {
    setOverrides(prev => ({
      ...prev,
      [itemId]: value
    }));
  };

  const getItemStatus = (item: ScorecardItem): 'pass' | 'fail' | 'na' => {
    return overrides[item.id] || item.status;
  };

  const passedCount = interaction.scorecard.filter(item => getItemStatus(item) === 'pass').length;
  const failedCount = interaction.scorecard.filter(item => getItemStatus(item) === 'fail').length;
  const totalCount = interaction.scorecard.length;

  return (
    <div className="p-8">
      {/* Back Button */}
      <Link
        href="/interactions"
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Interactions
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{interaction.customerName}</h1>
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                interaction.status === 'passed' ? 'bg-green-100 text-green-700' :
                interaction.status === 'failed' ? 'bg-red-100 text-red-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                {interaction.status.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                {interaction.type === 'call' ? (
                  <Phone className="w-4 h-4 mr-2" />
                ) : (
                  <MessageSquare className="w-4 h-4 mr-2" />
                )}
                {interaction.type.toUpperCase()}
              </div>
              <span>Agent: {interaction.agentName}</span>
              <span>{interaction.category}</span>
              <span>{interaction.date}</span>
              <span>{interaction.duration}</span>
            </div>
          </div>
          <div className="text-right">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full font-bold text-3xl ${
              interaction.overallScore >= 80 ? 'bg-green-100 text-green-700' :
              interaction.overallScore >= 60 ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {interaction.overallScore}
            </div>
            <p className="text-sm text-gray-600 mt-2">Overall Score</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Transcript */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Conversation Transcript</CardTitle>
            </CardHeader>
            <CardContent className="max-h-[800px] overflow-y-auto">
              <div className="space-y-4">
                {interaction.transcript.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'agent' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`max-w-[80%] ${
                      message.sender === 'agent' ? '' : ''
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-medium text-gray-700">
                          {message.sender === 'agent' ? interaction.agentName : interaction.customerName}
                        </span>
                        <span className="text-xs text-gray-500">{message.timestamp}</span>
                      </div>
                      <div className={`px-4 py-3 rounded-lg ${
                        message.sender === 'agent'
                          ? 'bg-blue-50 text-gray-900'
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Scorecard */}
        <div>
          <Card>
            <CardHeader>
              <div>
                <CardTitle>QA Scorecard</CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  {passedCount} passed • {failedCount} failed • {totalCount} total
                </p>
              </div>
            </CardHeader>
            <CardContent className="max-h-[800px] overflow-y-auto">
              <div className="space-y-4">
                {interaction.scorecard.map((item) => {
                  const isExpanded = expandedItems.has(item.id);
                  const currentStatus = getItemStatus(item);
                  const hasOverride = overrides[item.id] !== undefined;

                  return (
                    <div
                      key={item.id}
                      className={`border rounded-lg p-4 ${
                        currentStatus === 'pass' ? 'border-green-200 bg-green-50' :
                        currentStatus === 'fail' ? 'border-red-200 bg-red-50' :
                        'border-gray-200 bg-gray-50'
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-xs font-semibold text-gray-600 uppercase">
                              {item.category}
                            </span>
                            {hasOverride && (
                              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                                Manual Override
                              </span>
                            )}
                          </div>
                          <h4 className="font-medium text-gray-900">{item.criterion}</h4>
                        </div>
                        <div className="flex items-center space-x-2">
                          {currentStatus === 'pass' ? (
                            <CheckCircle className="w-6 h-6 text-green-600" />
                          ) : currentStatus === 'fail' ? (
                            <XCircle className="w-6 h-6 text-red-600" />
                          ) : (
                            <AlertCircle className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                      </div>

                      {/* AI Score Display */}
                      <div className="mb-3 text-sm">
                        <span className="text-gray-600">AI Assessment: </span>
                        <span className={`font-medium ${
                          item.aiScore === 'pass' ? 'text-green-700' :
                          item.aiScore === 'fail' ? 'text-red-700' :
                          'text-gray-700'
                        }`}>
                          {item.aiScore.toUpperCase()}
                        </span>
                      </div>

                      {/* Show/Hide Reasoning Button */}
                      <button
                        onClick={() => toggleExpanded(item.id)}
                        className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 font-medium mb-3"
                      >
                        {isExpanded ? (
                          <>
                            <EyeOff className="w-4 h-4" />
                            <span>Hide AI Reasoning</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" />
                            <span>Show AI Reasoning & Evidence</span>
                          </>
                        )}
                      </button>

                      {/* Expanded Details */}
                      {isExpanded && (
                        <div className="space-y-3 mb-4 pt-3 border-t border-gray-200">
                          <div>
                            <p className="text-xs font-semibold text-gray-600 mb-1">AI REASONING:</p>
                            <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                              {item.reasoning}
                            </p>
                          </div>
                          {item.evidence && (
                            <div>
                              <p className="text-xs font-semibold text-gray-600 mb-1">EVIDENCE FROM TRANSCRIPT:</p>
                              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200 italic">
                                "{item.evidence}"
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Manual Override Controls */}
                      <div className="flex items-center space-x-2 pt-3 border-t border-gray-200">
                        <span className="text-xs font-semibold text-gray-600 mr-2">MANUAL OVERRIDE:</span>
                        <button
                          onClick={() => handleOverride(item.id, 'pass')}
                          className={`px-3 py-1 text-xs font-medium rounded ${
                            currentStatus === 'pass'
                              ? 'bg-green-600 text-white'
                              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          Pass
                        </button>
                        <button
                          onClick={() => handleOverride(item.id, 'fail')}
                          className={`px-3 py-1 text-xs font-medium rounded ${
                            currentStatus === 'fail'
                              ? 'bg-red-600 text-white'
                              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          Fail
                        </button>
                        <button
                          onClick={() => handleOverride(item.id, 'na')}
                          className={`px-3 py-1 text-xs font-medium rounded ${
                            currentStatus === 'na'
                              ? 'bg-gray-600 text-white'
                              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          N/A
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Save Button */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  onClick={() => alert('Scorecard saved! (This is a demo)')}
                >
                  Save Scorecard
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
