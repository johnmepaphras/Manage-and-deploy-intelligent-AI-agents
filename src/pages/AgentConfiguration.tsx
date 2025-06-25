
import React from 'react';
import AgentConfigTabs from '@/components/AgentConfigTabs';
import KnowledgeSourcesTab from '@/components/KnowledgeSourcesTab';
import FormProcessingTab from '@/components/FormProcessingTab';
import DeploymentTab from '@/components/DeploymentTab';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Bot, Globe, FileText, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AgentConfiguration = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            className="mb-4 p-0 h-auto font-normal text-blue-600 hover:text-blue-700"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Agents
          </Button>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Configure Agent</h1>
              <p className="text-gray-600">Set up your agent's behavior and capabilities</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Agent Configuration Sidebar */}
          <div className="lg:col-span-1">
            <AgentConfigTabs />
          </div>

          {/* Agent Capabilities */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Configure Agent Capabilities</CardTitle>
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

export default AgentConfiguration;
