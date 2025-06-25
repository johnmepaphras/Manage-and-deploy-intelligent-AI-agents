
import React from 'react';
import AgentConfigTabs from '@/components/AgentConfigTabs';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AgentConfiguration = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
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

        {/* Agent Configuration */}
        <AgentConfigTabs />
      </div>
    </div>
  );
};

export default AgentConfiguration;
