'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';
import { sampleInteractions } from '@/lib/data';
import { Search, Filter, Phone, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export default function InteractionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'call' | 'chat'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passed' | 'failed' | 'review'>('all');

  // Filter interactions
  const filteredInteractions = sampleInteractions.filter(interaction => {
    const matchesSearch =
      interaction.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interaction.agentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interaction.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === 'all' || interaction.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || interaction.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Interactions</h1>
        <p className="text-gray-600 mt-1">View and analyze all customer interactions</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="py-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by customer, agent, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="call">Calls</option>
                <option value="chat">Chats</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="passed">Passed</option>
                <option value="failed">Failed</option>
                <option value="review">Review</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="mb-4 text-sm text-gray-600">
        Showing {filteredInteractions.length} of {sampleInteractions.length} interactions
      </div>

      {/* Interactions List */}
      <div className="space-y-4">
        {filteredInteractions.map((interaction) => (
          <Link key={interaction.id} href={`/interactions/${interaction.id}`}>
            <Card className="hover:shadow-lg hover:border-primary transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Type Icon */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      interaction.type === 'call' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {interaction.type === 'call' ? (
                        <Phone className={`w-5 h-5 ${
                          interaction.type === 'call' ? 'text-blue-600' : 'text-green-600'
                        }`} />
                      ) : (
                        <MessageSquare className="w-5 h-5 text-green-600" />
                      )}
                    </div>

                    {/* Interaction Details */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {interaction.customerName}
                        </h3>
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                          {interaction.type.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded ${
                          interaction.status === 'passed' ? 'bg-green-100 text-green-700' :
                          interaction.status === 'failed' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {interaction.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Agent</p>
                          <p className="font-medium text-gray-900">{interaction.agentName}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Category</p>
                          <p className="font-medium text-gray-900">{interaction.category}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Date</p>
                          <p className="font-medium text-gray-900">{interaction.date}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Duration</p>
                          <p className="font-medium text-gray-900">{interaction.duration}</p>
                        </div>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full font-bold text-2xl ${
                        interaction.overallScore >= 80 ? 'bg-green-100 text-green-700' :
                        interaction.overallScore >= 60 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {interaction.overallScore}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Overall Score</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredInteractions.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No interactions found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
