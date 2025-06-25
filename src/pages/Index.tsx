
import React from 'react';
import { Button } from '@/components/ui/button';
import { Bot, Plus, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import AgentCard from '@/components/AgentCard';

const Index = () => {
  const navigate = useNavigate();

  const agents = [
    {
      name: 'Invoice Approval',
      description: 'Automatically reviews and approves invoices based on company policies and spending limits',
      status: 'active' as const,
      color: 'green'
    },
    {
      name: 'Tax Form Data Entry',
      description: 'Extracts and processes tax form information with high accuracy and compliance validation',
      status: 'active' as const,
      color: 'blue'
    },
    {
      name: 'Expense Receipt Validation',
      description: 'Validates expense receipts for authenticity and policy compliance before reimbursement',
      status: 'draft' as const,
      color: 'purple'
    },
    {
      name: 'Document Classifier',
      description: 'Automatically categorizes and routes incoming documents to appropriate departments',
      status: 'paused' as const,
      color: 'orange'
    },
    {
      name: 'Customer Support Bot',
      description: 'Handles customer inquiries and provides instant support for common questions',
      status: 'active' as const,
      color: 'indigo'
    },
    {
      name: 'Contract Reviewer',
      description: 'Reviews contracts for compliance and flags potential issues before signing',
      status: 'draft' as const,
      color: 'red'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">KKC AI Agents</h1>
                <p className="text-gray-600">Manage and deploy intelligent AI agents for your organization</p>
              </div>
            </div>
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => navigate('/configure')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Agent
            </Button>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input 
                placeholder="Search agents..." 
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-2xl font-bold text-green-600">4</div>
              <div className="text-sm text-gray-600">Active Agents</div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-2xl font-bold text-gray-600">2</div>
              <div className="text-sm text-gray-600">Draft Agents</div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-2xl font-bold text-yellow-600">1</div>
              <div className="text-sm text-gray-600">Paused Agents</div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-2xl font-bold text-blue-600">6</div>
              <div className="text-sm text-gray-600">Total Agents</div>
            </div>
          </div>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <AgentCard
              key={index}
              name={agent.name}
              description={agent.description}
              status={agent.status}
              color={agent.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
