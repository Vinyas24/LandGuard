import React from 'react';
import { Shield, Database, Zap, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export const Features = () => {
  const features = [
    {
      icon: Database,
      title: 'Government Data Integration',
      description: 'Access verified land records from official government databases for accurate ownership information.'
    },
    {
      icon: Shield,
      title: 'Fraud Detection',
      description: 'Advanced AI algorithms identify suspicious patterns, overlapping boundaries, and ownership conflicts.'
    },
    {
      icon: Zap,
      title: 'Instant Verification',
      description: 'Get real-time results in seconds. No lengthy paperwork or waiting periods required.'
    },
    {
      icon: Lock,
      title: 'Secure & Private',
      description: 'All verification happens in your browser. Your searches are private and not stored anywhere.'
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Land Verification
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built with cutting-edge technology to ensure accurate and reliable land ownership verification
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};