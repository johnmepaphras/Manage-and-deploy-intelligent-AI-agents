
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { FileText, Upload, CheckCircle, Clock } from 'lucide-react';

const FormProcessingTab = () => {
  const formTypes = [
    {
      name: 'Invoice Processing',
      description: 'Extract data from invoices and receipts',
      status: 'active',
      accuracy: '99.2%',
      processed: 1247
    },
    {
      name: 'Tax Document Processing',
      description: 'Process W-2, 1099, and other tax forms',
      status: 'active',
      accuracy: '98.8%',
      processed: 832
    },
    {
      name: 'Contract Analysis',
      description: 'Extract key terms and clauses from contracts',
      status: 'draft',
      accuracy: 'N/A',
      processed: 0
    }
  ];

  return (
    <div className="space-y-6">
      {/* Form Processing Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Form Processing Capabilities</CardTitle>
          <CardDescription>
            Configure your agent's ability to process and extract data from various document types
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">2,079</div>
              <div className="text-sm text-gray-600">Documents Processed</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">99.0%</div>
              <div className="text-sm text-gray-600">Average Accuracy</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">2</div>
              <div className="text-sm text-gray-600">Active Form Types</div>
            </div>
          </div>

          <Button className="w-full">
            <Upload className="w-4 h-4 mr-2" />
            Upload Training Documents
          </Button>
        </CardContent>
      </Card>

      {/* Form Types */}
      <Card>
        <CardHeader>
          <CardTitle>Supported Form Types</CardTitle>
          <CardDescription>
            Manage the types of forms your agent can process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {formTypes.map((form) => (
              <div key={form.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{form.name}</h4>
                    <p className="text-sm text-gray-500">{form.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
                      <span>Accuracy: {form.accuracy}</span>
                      <span>Processed: {form.processed}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className={form.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-700'}
                  >
                    {form.status === 'active' ? (
                      <CheckCircle className="w-3 h-3 mr-1" />
                    ) : (
                      <Clock className="w-3 h-3 mr-1" />
                    )}
                    {form.status.charAt(0).toUpperCase() + form.status.slice(1)}
                  </Badge>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Processing Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Processing Settings</CardTitle>
          <CardDescription>
            Configure how your agent processes documents
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-process">Automatic Processing</Label>
              <p className="text-sm text-gray-500">Process documents automatically when uploaded</p>
            </div>
            <Switch id="auto-process" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="confidence-check">Confidence Validation</Label>
              <p className="text-sm text-gray-500">Flag documents with low confidence scores for review</p>
            </div>
            <Switch id="confidence-check" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="data-export">Auto Export Results</Label>
              <p className="text-sm text-gray-500">Automatically export processed data to connected systems</p>
            </div>
            <Switch id="data-export" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormProcessingTab;
