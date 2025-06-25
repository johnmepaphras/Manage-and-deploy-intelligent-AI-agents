
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Bot, FileText, MessageSquare, Settings, Globe, Users } from 'lucide-react';
import KnowledgeSourcesTab from './KnowledgeSourcesTab';
import FormProcessingTab from './FormProcessingTab';
import DeploymentTab from './DeploymentTab';

const AgentBuilder = () => {
  const [agentName, setAgentName] = useState('New Agent');
  const [agentDescription, setAgentDescription] = useState('');
  const [instructions, setInstructions] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Copilot Studio</h1>
              <p className="text-gray-600">Build intelligent AI agents for your organization</p>
            </div>
          </div>
          
          <nav className="flex items-center text-sm text-gray-500 gap-2">
            <span>My agents</span>
            <span>/</span>
            <span className="text-blue-600 font-medium">{agentName}</span>
          </nav>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Agent Configuration */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Agent Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Bot className="w-8 h-8 text-blue-600" />
                </div>
                
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your agent"
                    value={agentDescription}
                    onChange={(e) => setAgentDescription(e.target.value)}
                    className="mt-1 h-24"
                  />
                  {!agentDescription && (
                    <p className="text-sm text-red-500 mt-1">Description cannot be blank</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="instructions">Instructions</Label>
                  <Textarea
                    id="instructions"
                    placeholder="Give instructions to your agent"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="mt-1 h-32"
                  />
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Save Agent
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Configuration Tabs */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Configure Agent</CardTitle>
                    <CardDescription>
                      Set up your agent's capabilities and knowledge sources
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    In Development
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="knowledge" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger value="knowledge" className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Knowledge Sources
                    </TabsTrigger>
                    <TabsTrigger value="processing" className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Form Processing
                    </TabsTrigger>
                    <TabsTrigger value="deployment" className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Deployment
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="knowledge">
                    <KnowledgeSourcesTab />
                  </TabsContent>

                  <TabsContent value="processing">
                    <FormProcessingTab />
                  </TabsContent>

                  <TabsContent value="deployment">
                    <DeploymentTab />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentBuilder;
