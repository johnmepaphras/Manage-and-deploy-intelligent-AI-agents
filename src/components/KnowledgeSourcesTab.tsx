
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  FileText, 
  Globe, 
  MessageSquare, 
  Mail, 
  Plus, 
  Search,
  ExternalLink,
  CheckCircle
} from 'lucide-react';

const KnowledgeSourcesTab = () => {
  const [searchUrl, setSearchUrl] = useState('');
  const [connectedSources, setConnectedSources] = useState([
    {
      id: 1,
      name: 'SharePoint Documents',
      type: 'sharepoint',
      status: 'connected',
      itemCount: 342,
      lastSync: '2 hours ago'
    },
    {
      id: 2,
      name: 'OneDrive Files',
      type: 'onedrive',
      status: 'connected',
      itemCount: 128,
      lastSync: '1 hour ago'
    }
  ]);

  const knowledgeSources = [
    {
      name: 'SharePoint',
      description: 'Connect to SharePoint sites and document libraries',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600',
      available: true
    },
    {
      name: 'OneDrive',
      description: 'Access files from OneDrive for Business',
      icon: FileText,
      color: 'bg-green-100 text-green-600',
      available: true
    },
    {
      name: 'Microsoft Teams',
      description: 'Connect to Teams conversations and files',
      icon: MessageSquare,
      color: 'bg-purple-100 text-purple-600',
      available: true
    },
    {
      name: 'Outlook',
      description: 'Access emails and calendar information',
      icon: Mail,
      color: 'bg-orange-100 text-orange-600',
      available: true
    }
  ];

  const handleAddUrl = () => {
    if (searchUrl) {
      console.log('Adding URL:', searchUrl);
      setSearchUrl('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Knowledge Source */}
      <Card>
        <CardHeader>
          <CardTitle>Add Knowledge Source</CardTitle>
          <CardDescription>
            Click below or enter public website URLs to add content for your agent to reference in responses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Enter a URL"
                value={searchUrl}
                onChange={(e) => setSearchUrl(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={handleAddUrl} disabled={!searchUrl}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {knowledgeSources.map((source) => (
              <Card key={source.name} className="border hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${source.color}`}>
                        <source.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{source.name}</h3>
                        <p className="text-sm text-gray-500">{source.description}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Connected Sources */}
      <Card>
        <CardHeader>
          <CardTitle>Connected Knowledge Sources</CardTitle>
          <CardDescription>
            Manage your connected knowledge sources and their sync status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {connectedSources.length > 0 ? (
            <div className="space-y-4">
              {connectedSources.map((source) => (
                <div key={source.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{source.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{source.itemCount} items</span>
                        <span>Last sync: {source.lastSync}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-green-50 text-green-700">
                      Connected
                    </Badge>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Globe className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No knowledge sources connected yet</p>
              <p className="text-sm">Add your first knowledge source above to get started</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sync Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Sync Settings</CardTitle>
          <CardDescription>
            Configure how often your knowledge sources are updated
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-sync">Automatic Sync</Label>
              <p className="text-sm text-gray-500">Automatically sync knowledge sources every hour</p>
            </div>
            <Switch id="auto-sync" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="real-time">Real-time Updates</Label>
              <p className="text-sm text-gray-500">Get immediate updates when content changes</p>
            </div>
            <Switch id="real-time" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KnowledgeSourcesTab;
