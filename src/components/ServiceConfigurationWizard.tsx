import React, { useState, useEffect } from 'react';
// Added the "Download" icon
import { CheckCircle, AlertCircle, ArrowRight, Settings, Zap, Building, Link, Save, Clock, Download } from 'lucide-react';

// Mock UI components since we don't have access to the actual shadcn components
const Button = ({ children, onClick, disabled, variant = "default", size = "default", className = "", ...props }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      px-4 py-2 rounded-lg font-medium transition-all duration-200 
      ${variant === "outline" 
        ? "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50" 
        : "bg-blue-600 text-white hover:bg-blue-700"
      }
      ${size === "lg" ? "px-6 py-3 text-lg" : size === "sm" ? "px-3 py-1.5 text-sm" : ""}
      ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      ${className}
    `}
    {...props}
  >
    {children}
  </button>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-lg border border-gray-200 ${className}`}>
    {children}
  </div>
);

const Input = ({ className = "", ...props }) => (
  <input 
    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`} 
    {...props} 
  />
);

const Label = ({ children, ...props }) => (
  <label className="block text-sm font-medium text-gray-700 mb-1" {...props}>
    {children}
  </label>
);

const Badge = ({ children, variant = "default", className = "" }) => (
  <span className={`
    inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
    ${variant === "secondary" 
      ? "bg-gray-100 text-gray-800" 
      : "bg-green-100 text-green-800"
    }
    ${className}
  `}>
    {children}
  </span>
);

// Updated ResultsTable component
const ResultsTable = ({ data }) => {
  // Calculate AI recommended cost and source based on lowest cost
  const costs = [
    { source: 'XSU', cost: data.XSU_cost },
    { source: 'CCDB', cost: data.CCDB_cost },
    { source: 'WTE', cost: data.WTE_cost }
  ].filter(item => item.cost != null && !isNaN(item.cost) && item.cost > 0);

  // Find the lowest cost for AI recommendation
  const lowestCostOption = costs.length > 0 ? costs.reduce((min, current) => 
    current.cost < min.cost ? current : min
  ) : { source: 'N/A', cost: 0 };

  // Use selected_cost if available, otherwise use the lowest cost
  const aiRecommendedCost = data.selected_cost || lowestCostOption.cost;
  
  // Prioritize recommendedSource from the JSON response
  const recommendedSource = data.recommendedSource || lowestCostOption.source;

  return (
    <Card className="mt-8 p-6">
      {/* --- MODIFIED SECTION: Added Download Button --- */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Cost Analysis Results
        </h3>
        <a 
            href="https://docs.google.com/spreadsheets/d/1EJMDdOzz63BBFbmOqWxGdlk9GhpF1AqD-Vqmld-fCdg/edit?usp=sharing"
            target="_blank" 
            rel="noopener noreferrer"
        >
            <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Download size={16} />
                Download Results
            </Button>
        </a>
      </div>
      {/* --- END OF MODIFIED SECTION --- */}
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Source</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Cost</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="py-3 px-4 text-gray-900 font-medium">XSU</td>
              <td className="py-3 px-4 text-gray-900">
                {data.XSU_cost != null && data.XSU_cost > 0 ? `$${Number(data.XSU_cost).toFixed(2)}` : 'N/A'}
              </td>
              <td className="py-3 px-4">
                <Badge variant="secondary">Available</Badge>
              </td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-3 px-4 text-gray-900 font-medium">CCDB</td>
              <td className="py-3 px-4 text-gray-900">
                {data.CCDB_cost != null && data.CCDB_cost > 0 ? `$${Number(data.CCDB_cost).toFixed(2)}` : 'N/A'}
              </td>
              <td className="py-3 px-4">
                <Badge variant="secondary">Available</Badge>
              </td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-3 px-4 text-gray-900 font-medium">WTE</td>
              <td className="py-3 px-4 text-gray-900">
                {data.WTE_cost != null && data.WTE_cost > 0 ? `$${Number(data.WTE_cost).toFixed(2)}` : 'N/A'}
              </td>
              <td className="py-3 px-4">
                <Badge variant="secondary">Available</Badge>
              </td>
            </tr>
            <tr className="bg-blue-50 border-2 border-blue-200">
              <td className="py-3 px-4 text-gray-900 font-bold">
                AI Recommended ({recommendedSource})
              </td>
              <td className="py-3 px-4 text-blue-600 font-bold text-lg">
                {aiRecommendedCost != null && aiRecommendedCost > 0 ? `$${Number(aiRecommendedCost).toFixed(2)}` : 'N/A'}
              </td>
              <td className="py-3 px-4">
                <Badge className="bg-green-100 text-green-800">Recommended</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-semibold text-gray-900">Configuration:</span>
            <span className="ml-2 text-gray-600">{data.config || 'N/A'}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Country:</span>
            <span className="ml-2 text-gray-600">{data.country || 'N/A'}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

const ServiceConfigurationWizard = () => {
  const [formData, setFormData] = useState({
    cabinet: '',
    height: '',
    equipment: '',
    antennas: '',
    fpfh: '',
    country: ''
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [availableOptions, setAvailableOptions] = useState({});
  const [recommendedConfig, setRecommendedConfig] = useState(null);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [showWebhookConfig, setShowWebhookConfig] = useState(false);
  const [resultsData, setResultsData] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [processingTime, setProcessingTime] = useState(0);

  // Mock toast function
  const toast = ({ title, description, variant }) => {
    setToastMessage(`${title}: ${description}`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Timer for processing time display
  useEffect(() => {
    let timer;
    if (isSubmitting) {
      setProcessingTime(0);
      timer = setInterval(() => {
        setProcessingTime(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isSubmitting]);

  // Updated configuration database based on specifications
  const configurations = {
    'Config1': { height: '50m', equipment: 'RFM + 3x RRHs', antennas: '3x Antennas', fpfh: 'No FPFH', cabinet: 'AAOB Cabinet' },
    'Config2': { height: '50m', equipment: 'RFM + 6x RRHs', antennas: '3x Antennas', fpfh: 'No FPFH', cabinet: 'AAOB Cabinet' },
    'Config3': { height: '50m', equipment: 'RFM + 3x RRHs', antennas: '3x Antennas', fpfh: 'No FPFH', cabinet: 'No Cabinet' },
    'Config4': { height: '50m', equipment: 'RFM + 6x RRHs', antennas: '3x Antennas', fpfh: 'No FPFH', cabinet: 'No Cabinet' },
    'Config5': { height: '60m', equipment: '3x MAAs', antennas: 'No Antennas', fpfh: 'X1 Ground FPFH', cabinet: 'ACOC Cabinet' },
    'Config6': { height: '60m', equipment: '3x RRHs', antennas: '3x Antennas', fpfh: 'X1 Ground FPFH', cabinet: 'ACOC Cabinet' },
    'Config7': { height: '60m', equipment: '3x RRHs + 3x MAAs', antennas: '3x Antennas', fpfh: 'X2 Ground FPFH', cabinet: 'ACOC Cabinet' },
    'Config8': { height: '50m', equipment: '6x RRHs', antennas: '3x Antennas', fpfh: 'X1 Ground FPFH', cabinet: 'No Cabinet' },
    'Config9': { height: '50m', equipment: '6x RRHs', antennas: '3x Antennas', fpfh: 'No FPFH', cabinet: 'No Cabinet' },
    'Config10': { height: '15m', equipment: '3x RRHs', antennas: '3x Antennas', fpfh: 'X1 Tower FPFH', cabinet: 'No Cabinet' },
    'Config11': { height: '15m', equipment: '3x RRHs', antennas: '3x Antennas', fpfh: 'X1 Ground FPFH', cabinet: 'No Cabinet' },
    'Config12': { height: '15m', equipment: '3x RRHs', antennas: '3x Antennas', fpfh: 'No FPFH', cabinet: 'No Cabinet' },
    'Config13': { height: '15m', equipment: '3x RRHs', antennas: '3x Antennas', fpfh: 'X1 Tower FPFH', cabinet: 'ACOC Cabinet' },
    'Config14': { height: '15m', equipment: '3x IPAAs + 6x RRHs', antennas: 'No Antennas', fpfh: 'No FPFH', cabinet: 'AAOB Cabinet' },
    'Config15': { height: '50m', equipment: '3x IPAAs + 6x RRHs', antennas: 'No Antennas', fpfh: 'No FPFH', cabinet: 'No Cabinet' },
    'Config16': { height: '50m', equipment: '3x IPAAs + 6x RRHs', antennas: 'No Antennas', fpfh: 'X2 Tower FPFH', cabinet: 'ACOC Cabinet' }
  };

  const steps = [
    { key: 'cabinet', label: 'Cabinet Type', description: 'What type of cabinet do you require?', icon: Building },
    { key: 'height', label: 'Installation Height', description: 'Installation height in meters', icon: Zap },
    { key: 'equipment', label: 'Radio Equipment', description: 'Type of radio equipment needed', icon: Settings },
    { key: 'antennas', label: 'Antenna Requirements', description: 'Antenna configuration needed', icon: Zap },
    { key: 'fpfh', label: 'FPFH Configuration', description: 'FPFH setup requirements', icon: Settings },
    { key: 'country', label: 'Country', description: 'Deployment location', icon: Building }
  ];

  // Calculate available options based on current selections
  useEffect(() => {
    const currentStepKey = steps[currentStep]?.key;
    if (!currentStepKey) return;

    const validConfigs = Object.entries(configurations).filter(([_, config]) => {
      return Object.keys(formData).every(key => {
        if (!formData[key] || key === currentStepKey || key === 'country') return true;
        return config[key] === formData[key];
      });
    });

    const options = [...new Set(validConfigs.map(([_, config]) => config[currentStepKey]))];
    
    setAvailableOptions(prev => ({
      ...prev,
      [currentStepKey]: options.filter(Boolean)
    }));

    // If only one option available, auto-select it
    if (options.length === 1 && options[0] && currentStepKey !== 'country') {
      setFormData(prev => ({ ...prev, [currentStepKey]: options[0] }));
    }

    // Check for recommended config (excluding country from matching)
    const configKeys = Object.keys(formData).filter(key => key !== 'country');
    if (configKeys.every(key => formData[key])) {
      const matchingConfig = Object.entries(configurations).find(([_, config]) =>
        configKeys.every(key => config[key] === formData[key])
      );
      setRecommendedConfig(matchingConfig?.[0] || null);
    }
  }, [formData, currentStep]);

  const handleSelection = (value) => {
    const currentStepKey = steps[currentStep].key;
    setFormData(prev => ({ ...prev, [currentStepKey]: value }));
    
    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!webhookUrl) {
      toast({
        title: "N8N Webhook Required",
        description: "Please configure your N8N webhook URL before submitting",
        variant: "destructive",
      });
      setShowWebhookConfig(true);
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    setResultsData(null); // Clear any previous results
    
    const submissionData = {
      config: recommendedConfig || 'Custom Configuration',
      country: formData.country,
      timestamp: new Date().toISOString(),
      formData: formData
    };

    try {
      console.log('Submitting to N8N webhook:', webhookUrl);
      console.log('Submission data:', submissionData);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 120000); // Increased timeout to 2 minutes for n8n processing
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const responseData = await response.json();
      console.log('Response from N8N:', responseData);
      
      // Handle different possible response structures from n8n
      let parsedData = responseData;
      
      // If the response is wrapped in another object, try to extract the data
      if (responseData.data && typeof responseData.data === 'object') {
        parsedData = responseData.data;
      } else if (responseData.body && typeof responseData.body === 'object') {
        parsedData = responseData.body;
      } else if (Array.isArray(responseData) && responseData.length > 0) {
        parsedData = responseData[0];
      }

      console.log('Parsed data:', parsedData);
      
      // Extract cost values with multiple possible field names
      const extractCost = (data, fieldNames) => {
        for (const fieldName of fieldNames) {
          if (data[fieldName] != null && !isNaN(data[fieldName]) && data[fieldName] !== '') {
            return parseFloat(data[fieldName]);
          }
        }
        return null;
      };

      const xsuCost = extractCost(parsedData, ['XSU_cost', 'xSU_Cost', 'xsu_cost', 'XSU', 'xsu']);
      const ccdbCost = extractCost(parsedData, ['CCDB_cost', 'CCDB_Cost', 'ccdb_cost', 'CCDB', 'ccdb']);
      const wteCost = extractCost(parsedData, ['WTE_cost', 'WTE_Cost', 'wte_cost', 'WTE', 'wte']);
      const selectedCost = extractCost(parsedData, ['selected_cost', 'Selected_Cost', 'ai_recommended_cost', 'recommended_cost']);

      console.log('Extracted costs:', { xsuCost, ccdbCost, wteCost, selectedCost });
      
      // Validate that we have at least one valid cost
      if (xsuCost == null && ccdbCost == null && wteCost == null) {
        console.error('No valid cost data found in response:', parsedData);
        throw new Error(`No cost data found. Response structure: ${JSON.stringify(Object.keys(parsedData), null, 2)}`);
      }
      
      // Use the response data with extracted costs, including recommendedSource
      const finalData = {
        XSU_cost: xsuCost,
        CCDB_cost: ccdbCost,
        WTE_cost: wteCost,
        selected_cost: selectedCost,
        config: parsedData.config || recommendedConfig || 'Custom Configuration',
        country: parsedData.country || formData.country,
        // Correctly read recommendedSource from the JSON, handling both camelCase and snake_case
        recommendedSource: parsedData.recommendedSource || parsedData.recommended_source
      };
      
      console.log('Final data for display:', finalData);
      setResultsData(finalData);
      
      toast({
        title: "Analysis Complete",
        description: `Cost analysis completed successfully! Configuration: ${finalData.config}`,
      });
      
    } catch (error) {
      console.error('Submission failed:', error);
      setError(error.message);
      
      // Only show mock data if explicitly requested for testing
      toast({
        title: "Request Failed",
        description: error.name === 'AbortError' 
          ? "Request timed out - N8N workflow is taking too long to respond"
          : `Failed to get response from N8N: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveWebhookUrl = () => {
    if (webhookUrl) {
      setShowWebhookConfig(false);
      toast({
        title: "Webhook URL Saved",
        description: "Your N8N webhook URL has been saved successfully",
      });
    }
  };

  const resetForm = () => {
    setFormData({
      cabinet: '',
      height: '',
      equipment: '',
      antennas: '',
      fpfh: '',
      country: ''
    });
    setCurrentStep(0);
    setResultsData(null);
    setRecommendedConfig(null);
    setError(null);
  };

  const getStepStatus = (stepIndex) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'current';
    return 'upcoming';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) {
      return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
  };

  const currentStepKey = steps[currentStep]?.key;
  let currentOptions = availableOptions[currentStepKey] || [];

  if (currentStepKey === 'country') {
    currentOptions = ['Singapore', 'Thailand', 'Vietnam'];
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-5xl mx-auto">
        <Card className="bg-white shadow-xl border-0 overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Toast Message */}
            {toastMessage && (
              <div className="fixed top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
                {toastMessage}
              </div>
            )}

            {/* Enhanced Loading Overlay */}
            {isSubmitting && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <Card className="p-8 max-w-md mx-4">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Processing Cost Analysis</h3>
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-gray-600" />
                      <span className="text-gray-600 font-mono text-lg">{formatTime(processingTime)}</span>
                    </div>
                    <p className="text-gray-600 mb-4">
                      N8N workflow is analyzing costs from multiple sources...
                    </p>
                    <div className="space-y-2 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <span>Querying XSU database</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                        <span>Checking CCDB prices</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                        <span>Retrieving WTE costs</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
                        <span>AI selecting best option</span>
                      </div>
                    </div>
                    {processingTime > 30 && (
                      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">
                          This is taking longer than usual. The workflow may be processing complex queries.
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            )}

            {/* Error Display with Debug Info */}
            {error && !isSubmitting && (
              <Card className="mb-6 p-4 bg-red-50 border-red-200">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <span className="text-red-800 font-medium">Error: {error}</span>
                </div>
                <p className="text-red-600 text-sm">
                  Please check your N8N webhook URL and try again. Make sure the workflow is active and accessible.
                </p>
                <details className="mt-3">
                  <summary className="text-sm text-red-700 cursor-pointer hover:text-red-900">
                    Show Debug Information
                  </summary>
                  <div className="mt-2 p-3 bg-red-100 rounded text-xs text-red-800 font-mono">
                    <p><strong>Webhook URL:</strong> {webhookUrl}</p>
                    <p><strong>Expected Response Format:</strong></p>
                    <pre>{JSON.stringify({
                      "XSU_cost": "number",
                      "CCDB_cost": "number", 
                      "WTE_cost": "number",
                      "config": "string",
                      "country": "string",
                      "recommendedSource": "string"
                    }, null, 2)}</pre>
                  </div>
                </details>
              </Card>
            )}

            {/* Header */}
            <div className="text-center mb-12">
              <div className="mb-6 flex items-center justify-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <Button
                  onClick={() => setShowWebhookConfig(!showWebhookConfig)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Link size={16} />
                  N8N Config
                </Button>
                {resultsData && (
                  <Button
                    onClick={resetForm}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <Settings size={16} />
                    New Config
                  </Button>
                )}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Service Configuration Wizard
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Configure your telecommunications equipment with intelligent recommendations based on your requirements
              </p>
              
              {/* N8N Webhook Configuration */}
              {showWebhookConfig && (
                <Card className="mt-6 p-6 bg-gray-50 max-w-2xl mx-auto">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Link className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900">N8N Webhook Configuration</h3>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="webhook-url">
                        N8N Webhook URL
                      </Label>
                      <Input
                        id="webhook-url"
                        type="url"
                        placeholder="https://your-n8n-instance.com/webhook/service-configuration"
                        value={webhookUrl}
                        onChange={(e) => setWebhookUrl(e.target.value)}
                      />
                      <p className="text-xs text-gray-500">
                        Enter your N8N webhook URL. This will be saved for this session.
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={saveWebhookUrl}
                        size="sm"
                        className="flex items-center gap-2"
                        disabled={!webhookUrl}
                      >
                        <Save size={16} />
                        Save URL
                      </Button>
                      <Button
                        onClick={() => setShowWebhookConfig(false)}
                        variant="outline"
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            {/* Only show the wizard if no results are displayed */}
            {!resultsData && !isSubmitting && (
              <>
                {/* Progress Steps */}
                <div className="mb-12">
                  <div className="flex items-center justify-between mb-6 overflow-x-auto pb-4">
                    {steps.map((step, index) => {
                      const IconComponent = step.icon;
                      const status = getStepStatus(index);
                      
                      return (
                        <div key={step.key} className="flex items-center min-w-0 flex-shrink-0">
                          <div className="flex flex-col items-center">
                            <div className={`
                              w-12 h-12 rounded-xl flex items-center justify-center text-sm font-semibold 
                              transition-all duration-300 shadow-md
                              ${status === 'completed' 
                                ? 'bg-green-500 text-white' 
                                : status === 'current'
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                : 'bg-gray-200 text-gray-500'
                              }
                            `}>
                              {status === 'completed' ? (
                                <CheckCircle size={20} />
                              ) : (
                                <IconComponent size={20} />
                              )}
                            </div>
                            <div className="mt-2 text-center">
                              <p className="text-sm font-medium text-gray-900">{step.label}</p>
                              <p className="text-xs text-gray-600 hidden sm:block">
                                {step.description}
                              </p>
                            </div>
                          </div>
                          {index < steps.length - 1 && (
                            <div className={`
                              w-16 h-1 mx-4 rounded-full transition-all duration-300
                              ${status === 'completed' ? 'bg-green-500' : 'bg-gray-200'}
                            `} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="text-center">
                    <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      Step {currentStep + 1} of {steps.length}
                    </span>
                  </div>
                </div>

                {/* Current Step */}
                <div className="mb-12">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                      {steps[currentStep]?.label}
                    </h2>
                    <p className="text-lg text-gray-600">
                      {steps[currentStep]?.description}
                    </p>
                  </div>

                  {/* Options */}
                  <div className="max-w-3xl mx-auto">
                    {currentOptions.length > 0 ? (
                      <div className="grid gap-4">
                        {currentOptions.map((option) => (
                          <button
                            key={option}
                            onClick={() => handleSelection(option)}
                            className={`
                              group p-6 text-left rounded-2xl border-2 transition-all duration-300 
                              hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]
                              ${formData[currentStepKey] === option
                                ? 'border-blue-600 bg-blue-50 shadow-lg'
                                : 'border-gray-200 bg-white hover:border-blue-300'
                              }
                            `}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div className={`
                                  w-6 h-6 rounded-full border-2 flex items-center justify-center
                                  ${formData[currentStepKey] === option
                                    ? 'border-blue-600 bg-blue-600'
                                    : 'border-gray-300 group-hover:border-blue-300'
                                  }
                                `}>
                                  {formData[currentStepKey] === option && (
                                    <CheckCircle size={16} className="text-white" />
                                  )}
                                </div>
                                <span className="font-semibold text-gray-900 text-lg">
                                  {option}
                                </span>
                              </div>
                              <ArrowRight 
                                size={24} 
                                className={`
                                  transition-all duration-300 text-gray-400
                                  ${formData[currentStepKey] === option 
                                    ? 'opacity-100 translate-x-0 text-blue-600' 
                                    : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                                  }
                                `}
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <Card className="p-8 text-center border-orange-200 bg-orange-50">
                        <AlertCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          No Options Available
                        </h3>
                        <p className="text-gray-600">
                          No configuration options match your current selection. Please go back and adjust your choices.
                        </p>
                      </Card>
                    )}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center gap-4">
                  <Button
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    variant="outline"
                    size="lg"
                    className="min-w-24"
                  >
                    Back
                  </Button>

                  {/* Recommendation Display */}
                  {recommendedConfig && (
                    <Card className="flex-1 p-4 bg-green-50 border-green-200 mx-4">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="font-semibold text-green-800">
                            Recommended Configuration
                          </span>
                        </div>
                        <p className="text-lg font-bold text-gray-900">
                          {recommendedConfig}
                        </p>
                      </div>
                    </Card>
                  )}

                  {/* Next/Submit Button */}
                  {currentStep === steps.length - 1 && formData[currentStepKey] ? (
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 min-w-32 flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Processing...
                        </>
                      ) : webhookUrl ? (
                        <>
                          <Link size={18} />
                          Submit to N8N
                        </>
                      ) : (
                        'Configure N8N'
                      )}
                    </Button>
                  ) : (
                    <Button
                      disabled={!formData[currentStepKey]}
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 min-w-24"
                      onClick={() => {
                        if (formData[currentStepKey] && currentStep < steps.length - 1) {
                          setCurrentStep(currentStep + 1);
                        }
                      }}
                    >
                      Next
                    </Button>
                  )}
                </div>

                {/* Current Selection Summary */}
                {Object.values(formData).some(Boolean) && (
                  <Card className="mt-8 p-6 bg-gray-50">
                    <h3 className="font-semibold text-gray-900 mb-4 text-lg">
                      Current Selection Summary
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(formData).map(([key, value]) => 
                        value ? (
                          <div key={key} className="space-y-1">
                            <p className="text-sm text-gray-600 capitalize font-medium">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </p>
                            <p className="font-semibold text-gray-900">
                              {value}
                            </p>
                          </div>
                        ) : null
                      )}
                    </div>
                  </Card>
                )}

                {/* Configuration Details */}
                {recommendedConfig && (
                  <Card className="mt-6 p-6 bg-blue-50 border-blue-200">
                    <h3 className="font-semibold text-gray-900 mb-4 text-lg">
                      Configuration Details
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(configurations[recommendedConfig]).map(([key, value]) => (
                        <div key={key} className="space-y-1">
                          <p className="text-sm text-gray-600 capitalize font-medium">
                            {key}
                          </p>
                          <p className="font-semibold text-blue-600">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
                
              </>
            )}
            
            {/* Results Table */}
            {resultsData && <ResultsTable data={resultsData} />}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ServiceConfigurationWizard;