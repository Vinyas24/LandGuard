import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, MapPin, Calendar, User, Ruler } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export const ResultsPanel = ({ results, selectedPlot, onPlotSelect }) => {
  if (!results || results.length === 0) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No results to display</p>
          <p className="text-sm text-muted-foreground mt-2">Enter search criteria to verify land ownership</p>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'suspicious':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'invalid':
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'verified':
        return 'success';
      case 'suspicious':
        return 'warning';
      case 'invalid':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-4">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">Search Results</h3>
        <p className="text-sm text-muted-foreground">
          Found {results.length} matching record(s)
        </p>
      </div>

      <div className="space-y-4">
        {results.map((plot, index) => (
          <motion.div
            key={plot.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                selectedPlot?.id === plot.id ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
              onClick={() => onPlotSelect(plot)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(plot.status)}
                    <CardTitle className="text-lg">{plot.plotNumber}</CardTitle>
                  </div>
                  <Badge variant={getStatusVariant(plot.status)}>
                    {plot.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">Owner</div>
                      <div className="font-medium text-foreground">{plot.owner}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-xs text-muted-foreground">Area</div>
                      <div className="font-medium text-foreground">{plot.area} {plot.unit}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{plot.village}, {plot.district}</span>
                </div>

                {plot.registrationDate !== 'N/A' && (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Registered: {plot.registrationDate}</span>
                  </div>
                )}

                {plot.issues && plot.issues.length > 0 && (
                  <div className="mt-3 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <div className="text-xs font-semibold text-destructive mb-2">Issues Detected:</div>
                    <ul className="text-xs text-destructive space-y-1">
                      {plot.issues.map((issue, idx) => (
                        <li key={idx}>• {issue}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlotSelect(plot);
                  }}
                >
                  View on Map
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};