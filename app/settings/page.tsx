import { Card, CardContent } from '@/components/Card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Configure your SmartQA platform</p>
      </div>

      <Card>
        <CardContent className="py-12 text-center">
          <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Settings Coming Soon</h3>
          <p className="text-gray-600">Platform configuration options will be available here</p>
        </CardContent>
      </Card>
    </div>
  );
}
