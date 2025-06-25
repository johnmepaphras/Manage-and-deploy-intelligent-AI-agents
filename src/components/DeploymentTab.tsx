
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { 
  MessageSquare, 
  Globe, 
  Smartphone, 
  Share2,
  Copy,
  ExternalLink,
  CheckCircle,
  Users,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DeploymentTab = () => {
  const [isDeployed, setIsDeployed] = useState(false);
  const [agentUrl] = useState('https://agent.copilot-studio.com/agents/new-agent-xyz123');
  const { toast } = useToast();

  const deploymentChannels = [
    {
      name: 'Microsoft Teams',
      description: 'Deploy directly to Teams for seamless collaboration',
      icon: MessageSquare,
      color: 'bg-purple-100 text-purple-600',
      available: true,
      deployed: true
    },
    {
      name: 'Web Chat',
      description: 'Embed on websites with customizable chat widget',
      icon: Globe,
      color: 'bg-blue-100 text-blue-600',
      available: true,
      deployed: false
    },
    {
      name: 'Mobile App',
      description: 'Native mobile integration for iOS and Android',
      icon: Smartphone,
      color: 'bg-green-100 text-green-600',
      available: true,
      deployed: false
    },
    {
      name: 'SharePoint',
      description: 'Integrate with SharePoint sites and pages',
      icon: Share2,
      color: 'bg-orange-100 text-orange-600',
      available: false,
      deployed: false
    }
  ];

  const teamMembers = [
    { name: 'Sarah Johnson', role: 'Admin', access: 'Full Access', avatar: 'SJ' },
    { name: 'Mike Chen', role: 'Editor', access: 'Edit Only', avatar: 'MC' },
    { name: 'Lisa Rodriguez', role: 'Viewer', access: 'Read Only', avatar: 'LR' }
  ];

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(agentUrl);
    toast({
      title: "URL Copied",
      description: "Agent URL has been copied to clipboard",
    });
  };

  const handleDeploy = () => {
    setIsDeployed(true);
    toast({
      title: "Agent Deployed",
      description: "Your agent is now live and ready to use",
    });
  };

  return (
    <div className="space-y-6">
      {/* Deployment Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Deployment Status</CardTitle>
              <CardDescription>
                Manage your agent deployment and access settings
              </CardDescription>
            </div>
            <Badge 
              variant={isDeployed ? 'default' : 'secondary'}
              className={isDeployed ? 'bg-green-100 text-green-700' : ''}
            >
              {isDeployed ? 'Deployed' : 'Draft'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="deploy-switch">Deploy Agent</Label>
                <p className="text-sm text-gray-500">Make your agent available to users</p>
              </div>
              <Switch 
                id="deploy-switch"
                checked={isDeployed}
                onCheckedChange={setIsDeployed}
              />
            </div>

            {isDeployed && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-800">Agent is Live</span>
                </div>
                <p className="text-sm text-green-700 mb-3">
                  Your agent is deployed and accessible to authorized users
                </p>
                <div className="flex items-center gap-2">
                  <Input value={agentUrl} readOnly className="flex-1 text-sm" />
                  <Button size="sm" variant="outline" onClick={handleCopyUrl}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {!isDeployed && (
              <Button onClick={handleDeploy} className="w-full bg-blue-600 hover:bg-blue-700">
                Deploy Agent
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Deployment Channels */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment Channels</CardTitle>
          <CardDescription>
            Choose where your agent will be available to users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deploymentChannels.map((channel) => (
              <Card key={channel.name} className="border">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${channel.color}`}>
                        <channel.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{channel.name}</h3>
                        <p className="text-sm text-gray-500">{channel.description}</p>
                      </div>
                    </div>
                    {channel.deployed && (
                      <Badge variant="secondary" className="bg-green-50 text-green-700">
                        Active
                      </Badge>
                    )}
                  </div>
                  <Button 
                    variant={channel.deployed ? "outline" : "default"}
                    size="sm" 
                    className="w-full"
                    disabled={!channel.available}
                  >
                    {channel.deployed ? 'Configure' : channel.available ? 'Deploy' : 'Coming Soon'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Teams Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-600" />
            Microsoft Teams Integration
          </CardTitle>
          <CardDescription>
            Deploy your agent directly to Microsoft Teams
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h4 className="font-medium text-purple-800 mb-2">Teams Bot Deployed</h4>
              <p className="text-sm text-purple-700 mb-3">
                Your agent is available in Microsoft Teams and can be added to channels and chats
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </Button>
                <Button size="sm" variant="outline">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open in Teams
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Teams Features</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Direct Messages</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Channel Mentions</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">File Sharing</span>
                  <Switch />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Access Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Access Management
          </CardTitle>
          <CardDescription>
            Control who can access and manage your agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Button variant="outline">
                <Users className="w-4 h-4 mr-2" />
                Add Team Member
              </Button>
            </div>

            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                      {member.avatar}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{member.name}</h4>
                      <p className="text-xs text-gray-500">{member.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-xs">
                      {member.access}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeploymentTab;
