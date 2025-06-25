
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Scan, 
  FileCheck, 
  Receipt, 
  Upload,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

const FormProcessingTab = () => {
  const [processingEnabled, setProcessingEnabled] = useState(true);
  
  const processingCapabilities = [
    {
      name: 'Text Extraction',
      description: 'Extract text from documents, images, and PDFs',
      icon: Scan,
      enabled: true,
      accuracy: 95
    },
    {
      name: 'Form Recognition',
      description: 'Automatically identify and extract form fields',
      icon: FileText,
      enabled: true,
      accuracy: 92
    },
    {
      name: 'Document Summarization',
      description: 'Generate concise summaries of long documents',
      icon: FileCheck,
      enabled: true,
      accuracy: 88
    },
    {
      name: 'Invoice Processing',
      description: 'Extract key information from invoices and receipts',
      icon: Receipt,
      enabled: false,
      accuracy: 90
    }
  ];

  const useCases = [
    {
      name: 'Invoice Approval',
      description: 'Streamline invoice processing and approval workflows',
      status: 'active',
      documentsProcessed: 1250,
      icon: Receipt
    },
    {
      name: 'Tax Form Data Entry',
      description: 'Automatically extract data from tax forms',
      status: 'pending',
      documentsProcessed: 340,
      icon: FileText
    },
    {
      name: 'Expense Receipt Validation',
      description: 'Validate and categorize expense receipts',
      status: 'active',
      documentsProcessed: 890,
      icon: FileCheck
    }
  ];

  const recentProcessing = [
    {
      id: 1,
      fileName: 'Invoice_2024_001.pdf',
      type: 'Invoice',
      status: 'completed',
      confidence: 96,
      processedAt: '2 minutes ago'
    },
    {
      id: 2,
      fileName: 'Expense_Receipt_March.jpg',
      type: 'Receipt',
      status: 'processing',
      confidence: null,
      processedAt: 'Processing...'
    },
    {
      id: 3,
      fileName: 'Tax_Form_W2.pdf',
      type: 'Tax Form',
      status: 'completed',
      confidence: 94,
      processedAt: '15 minutes ago'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'processing':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Processing Capabilities */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Form Processing Capabilities</CardTitle>
              <CardDescription>
                Enable AI-powered document processing and text extraction
              </CardDescription>
            </div>
            <Switch 
              checked={processingEnabled}
              onCheckedChange={setProcessingEnabled}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {processingCapabilities.map((capability) => (
              <Card key={capability.name} className="border">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <capability.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{capability.name}</h3>
                        <p className="text-sm text-gray-500">{capability.description}</p>
                      </div>
                    </div>
                    <Switch 
                      checked={capability.enabled && processingEnabled}
                      disabled={!processingEnabled}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Accuracy</span>
                      <span>{capability.accuracy}%</span>
                    </div>
                    <Progress value={capability.accuracy} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Use Cases */}
      <Card>
        <CardHeader>
          <CardTitle>Example Use Cases</CardTitle>
          <CardDescription>
            Pre-configured workflows for common document processing scenarios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {useCases.map((useCase) => (
              <div key={useCase.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <useCase.icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{useCase.name}</h4>
                    <p className="text-sm text-gray-500">{useCase.description}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {useCase.documentsProcessed} documents processed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={useCase.status === 'active' ? 'default' : 'secondary'}
                    className={useCase.status === 'active' ? 'bg-green-100 text-green-700' : ''}
                  >
                    {useCase.status}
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

      {/* Upload Documents */}
      <Card>
        <CardHeader>
          <CardTitle>Test Document Processing</CardTitle>
          <CardDescription>
            Upload documents to test your form processing capabilities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Upload Documents</h3>
            <p className="text-gray-500 mb-4">
              Drag and drop files here, or click to browse
            </p>
            <Button variant="outline">
              Choose Files
            </Button>
            <p className="text-xs text-gray-400 mt-2">
              Supports PDF, JPG, PNG, DOCX (Max 10MB)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Recent Processing */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Processing Activity</CardTitle>
          <CardDescription>
            View the latest document processing results
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentProcessing.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <div>
                    <h4 className="font-medium text-sm">{item.fileName}</h4>
                    <p className="text-xs text-gray-500">{item.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  {item.confidence && (
                    <p className="text-sm font-medium">{item.confidence}% confidence</p>
                  )}
                  <p className="text-xs text-gray-500">{item.processedAt}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormProcessingTab;
