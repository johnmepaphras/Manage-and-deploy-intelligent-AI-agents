
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, FileText, Settings } from 'lucide-react';

const AgentConfigTabs = () => {
  const [agentName, setAgentName] = useState('New Agent');
  const [agentDescription, setAgentDescription] = useState('');
  const [instructions, setInstructions] = useState('');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Agent Configuration
        </CardTitle>
        <CardDescription>
          Configure your agent's basic information and behavior
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Bot className="w-4 h-4" />
              Basic Info
            </TabsTrigger>
            <TabsTrigger value="instructions" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Instructions
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4 mt-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                <Bot className="w-8 h-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="mb-4">
                  <Label htmlFor="name">Agent Name</Label>
                  <Input
                    id="name"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="mt-1"
                    placeholder="Enter agent name"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what your agent does"
                    value={agentDescription}
                    onChange={(e) => setAgentDescription(e.target.value)}
                    className="mt-1 h-24"
                  />
                  {!agentDescription && (
                    <p className="text-sm text-red-500 mt-1">Description cannot be blank</p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="instructions" className="space-y-4 mt-6">
            <div>
              <Label htmlFor="instructions">Agent Instructions</Label>
              <p className="text-sm text-gray-500 mb-3">
                Provide detailed instructions on how your agent should behave and respond
              </p>
              <Textarea
                id="instructions"
                placeholder="Enter detailed instructions for your agent..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="mt-1 h-48"
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 mb-2">Tips for writing good instructions:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Be specific about the agent's role and purpose</li>
                <li>• Include examples of how the agent should respond</li>
                <li>• Define any specific terminology or context</li>
                <li>• Set clear boundaries on what the agent should and shouldn't do</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4 mt-6">
            <div className="space-y-4">
              <div>
                <Label>Agent Avatar</Label>
                <p className="text-sm text-gray-500 mb-3">
                  Choose an avatar for your agent
                </p>
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-blue-500">
                    <Bot className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-transparent hover:border-gray-300">
                    <Bot className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-transparent hover:border-green-300">
                    <Bot className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div>
                <Label>Agent ID</Label>
                <p className="text-sm text-gray-500 mb-2">
                  Unique identifier for your agent
                </p>
                <Input value="agent-xyz123" readOnly className="bg-gray-50" />
              </div>

              <div>
                <Label>Created</Label>
                <p className="text-sm text-gray-500">
                  December 25, 2024 at 2:30 PM
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-6 pt-4 border-t">
          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            Save Agent Configuration
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgentConfigTabs;
