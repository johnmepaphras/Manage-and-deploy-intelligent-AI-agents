
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Edit, Play, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AgentCardProps {
  name: string;
  description: string;
  status: 'active' | 'draft' | 'paused';
  icon?: React.ReactNode;
  color?: string;
}

const AgentCard = ({ name, description, status, icon, color = 'blue' }: AgentCardProps) => {
  const navigate = useNavigate();

  const statusColors = {
    active: 'bg-green-100 text-green-800 border-green-200',
    draft: 'bg-gray-100 text-gray-800 border-gray-200',
    paused: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center`}>
              {icon || <Bot className={`w-6 h-6 text-${color}-600`} />}
            </div>
            <div>
              <CardTitle className="text-lg">{name}</CardTitle>
              <Badge variant="outline" className={`text-xs mt-1 ${statusColors[status]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <CardDescription className="text-sm text-gray-600 mb-4 min-h-[2.5rem]">
          {description}
        </CardDescription>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="flex-1"
            onClick={() => navigate('/configure')}
          >
            <Edit className="w-4 h-4 mr-2" />
            Configure
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            <Play className="w-4 h-4 mr-2" />
            Deploy
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgentCard;
