import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ResultsData {
  XSU_cost: number;
  CCDB_cost: number;
  WTE_cost: number;
  ai_recommended_cost?: number;
  recommended_source?: string;
  config?: string;
  country?: string;
}

interface ResultsTableProps {
  data: ResultsData;
}

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  // Calculate AI recommended cost and source
  const costs = [
    { source: 'XSU', cost: data.XSU_cost },
    { source: 'CCDB', cost: data.CCDB_cost },
    { source: 'WTE', cost: data.WTE_cost }
  ];

  // Find the lowest cost for AI recommendation
  const lowestCostOption = costs.reduce((min, current) => 
    current.cost < min.cost ? current : min
  );

  const aiRecommendedCost = data.ai_recommended_cost || lowestCostOption.cost;
  const recommendedSource = data.recommended_source || lowestCostOption.source;

  return (
    <Card className="mt-8 p-6">
      <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
        Cost Analysis Results
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Source</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Cost</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border/50">
              <td className="py-3 px-4 text-foreground font-medium">XSU</td>
              <td className="py-3 px-4 text-foreground">${data.XSU_cost?.toFixed(2) || 'N/A'}</td>
              <td className="py-3 px-4">
                <Badge variant="secondary">Available</Badge>
              </td>
            </tr>
            <tr className="border-b border-border/50">
              <td className="py-3 px-4 text-foreground font-medium">CCDB</td>
              <td className="py-3 px-4 text-foreground">${data.CCDB_cost?.toFixed(2) || 'N/A'}</td>
              <td className="py-3 px-4">
                <Badge variant="secondary">Available</Badge>
              </td>
            </tr>
            <tr className="border-b border-border/50">
              <td className="py-3 px-4 text-foreground font-medium">WTE</td>
              <td className="py-3 px-4 text-foreground">${data.WTE_cost?.toFixed(2) || 'N/A'}</td>
              <td className="py-3 px-4">
                <Badge variant="secondary">Available</Badge>
              </td>
            </tr>
            <tr className="bg-primary/5 border-2 border-primary/20">
              <td className="py-3 px-4 text-foreground font-bold">AI Recommended ({recommendedSource})</td>
              <td className="py-3 px-4 text-primary font-bold text-lg">${aiRecommendedCost?.toFixed(2) || 'N/A'}</td>
              <td className="py-3 px-4">
                <Badge className="bg-success text-success-foreground">Recommended</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-4 bg-muted/30 rounded-lg">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-semibold text-foreground">Configuration:</span>
            <span className="ml-2 text-muted-foreground">{data.config || 'N/A'}</span>
          </div>
          <div>
            <span className="font-semibold text-foreground">Country:</span>
            <span className="ml-2 text-muted-foreground">{data.country || 'N/A'}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ResultsTable;