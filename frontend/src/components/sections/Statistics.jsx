import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { TrendingUp, Users, Shield, AlertTriangle } from 'lucide-react';

export const Statistics = () => {
  const stats = [
    {
      icon: Users,
      label: 'Total Verifications',
      value: '5,234',
      change: '+12%',
      trend: 'up'
    },
    {
      icon: Shield,
      label: 'Verified Properties',
      value: '4,892',
      change: '+8%',
      trend: 'up'
    },
    {
      icon: AlertTriangle,
      label: 'Frauds Detected',
      value: '342',
      change: '-5%',
      trend: 'down'
    },
    {
      icon: TrendingUp,
      label: 'Success Rate',
      value: '98.2%',
      change: '+2%',
      trend: 'up'
    }
  ];

  const chartData = [
    { month: 'Jan', verifications: 320, frauds: 42 },
    { month: 'Feb', verifications: 410, frauds: 38 },
    { month: 'Mar', verifications: 480, frauds: 45 },
    { month: 'Apr', verifications: 520, frauds: 35 },
    { month: 'May', verifications: 590, frauds: 30 },
    { month: 'Jun', verifications: 650, frauds: 28 }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Impact & Statistics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world impact of LandGuard AI in preventing land fraud across India
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-primary/10 text-primary w-10 h-10 rounded-lg flex items-center justify-center">
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-success' : 'text-destructive'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Verification Trends (Last 6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="verifications" fill="hsl(var(--primary))" name="Verifications" />
                    <Bar dataKey="frauds" fill="hsl(var(--destructive))" name="Frauds Detected" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};