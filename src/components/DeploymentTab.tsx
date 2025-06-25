
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { 
  Globe, 
  MessageSquare, 
  Mail, 
  Smartphone, 
  Users,
  Settings,
  ExternalLink,
  Copy
} from 'lucide-react';

const DeploymentTab = () => {
  const deploymentChannels = [
    {
      name: 'Web Chat Widget',
      description: 'Embed agent as a chat widget on your website',
      icon: MessageSquare,
      status: 'active',
      endpoint: 'https://api.kkc.ai/agents/chat/abc123'
    },
    {
      name: 'Microsoft Teams',
      description: 'Deploy as a Teams bot for internal use',
      icon: MessageSquare,
      status: 'draft',
      endpoint: null
    },
    {
      name: 'Email Integration',
      description: 'Process emails and respond automatically',
      icon: Mail,
      status: 'draft',
      endpoint: null
    },
    {
      name: 'Mobile App API',
      description: 'Integrate with mobile applications via API',
      icon: Smartphone,
      status: 'draft',
      endpoint: null
    }
  ];

  return (
    <div className="space-y-6">
      {/* Deployment Status */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment Status</CardTitle>
          <CardDescription>
            Current deployment status and performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">1</div>
              <div className="text-sm text-gray-600">Active Deployments</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">1,247</div>
              <div className="text-sm text-gray-600">Total Interactions</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">98.5%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">2.3s</div>
              <div className="text-sm text-gray-600">Avg Response Time</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="bg-green-600 hover:bg-green-700">
              <Globe className="w-4 h-4 mr-2" />
              Deploy Agent
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Advanced Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Deployment Channels */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment Channels</CardTitle>
          <CardDescription>
            Choose where and how users can interact with your agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {deploymentChannels.map((channel) => (
              <div key={channel.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <channel.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{channel.name}</h4>
                    <p className="text-sm text-gray-500">{channel.description}</p>
                    {channel.endpoint && (
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {channel.endpoint}
                        </code>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className={channel.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-700'}
                  >
                    {channel.status.charAt(0).toUpperCase() + channel.status.slice(1)}
                  </Badge>
                  <Button variant="outline" size="sm">
                    {channel.status === 'active' ? 'Configure' : 'Setup'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Access Control */}
      <Card>
        <CardHeader>
          <CardTitle>Access Control</CardTitle>
          <CardDescription>
            Manage who can access and use your agent
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="public-access">Public Access</Label>
              <p className="text-sm text-gray-500">Allow anyone to interact with your agent</p>
            </div>
            <Switch id="public-access" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auth-required">Authentication Required</Label>
              <p className="text-sm text-gray-500">Require users to authenticate before using the agent</p>
            </div>
            <Switch id="auth-required" defaultChecked />
          </div>

          <div>
            <Label htmlFor="allowed-domains">Allowed Domains</Label>
            <p className="text-sm text-gray-500 mb-2">Comma-separated list of domains that can embed this agent</p>
            <Input 
              id="allowed-domains" 
              placeholder="example.com, company.com"
              className="mt-1"
            />
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Currently accessible by: <strong>KKC Team Members</strong></span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeploymentTab;
