import React from 'react';
import { Shield, MapPin, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';

export const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Powered by Government Data
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Prevent Land Fraud with{' '}
              <span className="text-primary">AI-Powered</span>{' '}
              Verification
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Instantly validate land ownership, detect fraud, and make informed property decisions using official government datasets.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="xl" onClick={onGetStarted} className="shadow-elegant">
                Verify Land Now
              </Button>
              <Button size="xl" variant="outline" onClick={() => {
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                How It Works
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">5000+</div>
                <div className="text-sm text-muted-foreground">Verifications</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Free to Use</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-elegant">
              <div className="absolute -top-4 -right-4 bg-success text-success-foreground rounded-full p-3">
                <CheckCircle className="w-6 h-6" />
              </div>

              {/* Mock verification display */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium text-foreground">Plot 123/A, Whitefield</div>
                    <div className="text-sm text-muted-foreground">Bangalore Urban</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Ownership Status</span>
                    <span className="flex items-center gap-1 text-success text-sm font-medium">
                      <CheckCircle className="w-4 h-4" />
                      Verified
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Owner Name</span>
                    <span className="text-sm font-medium text-foreground">Rajesh Kumar</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Plot Area</span>
                    <span className="text-sm font-medium text-foreground">2400 sq ft</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Boundary Check</span>
                    <span className="flex items-center gap-1 text-success text-sm font-medium">
                      <CheckCircle className="w-4 h-4" />
                      No Issues
                    </span>
                  </div>
                </div>

                <div className="bg-success/10 border border-success/20 rounded-lg p-4 mt-4">
                  <div className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-success mt-0.5" />
                    <div>
                      <div className="font-medium text-success text-sm">Property Verified</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        This property has passed all fraud detection checks
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status indicators */}
            <div className="absolute -bottom-6 -left-6 bg-background border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success animate-pulse-glow"></div>
                  <span className="text-xs text-muted-foreground">Valid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning"></div>
                  <span className="text-xs text-muted-foreground">Suspicious</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <span className="text-xs text-muted-foreground">Invalid</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};