import React from 'react';
import { Search, MapPin, Shield, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';

export const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: 'Enter Plot Details',
      description: 'Simply provide the plot/survey number, village, and district information.',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: MapPin,
      title: 'AI Verification',
      description: 'Our system cross-references government datasets and validates ownership records.',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      icon: Shield,
      title: 'Fraud Detection',
      description: 'Advanced algorithms detect overlaps, boundary issues, and ownership discrepancies.',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      icon: CheckCircle,
      title: 'Get Results',
      description: 'View detailed verification results with visual map representation and status indicators.',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How LandGuard AI Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to verify land ownership and prevent fraud
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-elegant transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col">
                  <div className={`${step.bgColor} ${step.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-semibold text-primary mb-2">Step {index + 1}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};