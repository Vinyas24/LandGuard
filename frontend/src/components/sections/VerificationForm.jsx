import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { searchLandData } from '../../data/mockData';
import { toast } from 'sonner';

export const VerificationForm = ({ onSearchResults }) => {
  const [formData, setFormData] = useState({
    plotNumber: '',
    village: '',
    district: ''
  });
  const [isSearching, setIsSearching] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.plotNumber && !formData.village && !formData.district) {
      toast.error('Please enter at least one search criteria');
      return;
    }

    setIsSearching(true);

    // Simulate API call delay
    setTimeout(() => {
      const results = searchLandData(
        formData.plotNumber,
        formData.village,
        formData.district
      );

      setIsSearching(false);

      if (results.length === 0) {
        toast.error('No matching land records found');
      } else {
        toast.success(`Found ${results.length} matching record(s)`);
        onSearchResults(results);
      }
    }, 1500);
  };

  const handleClear = () => {
    setFormData({
      plotNumber: '',
      village: '',
      district: ''
    });
  };

  return (
    <section id="verify" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Verify Land Ownership
            </h2>
            <p className="text-lg text-muted-foreground">
              Enter the property details below to check ownership and detect potential fraud
            </p>
          </div>

          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                Land Search
              </CardTitle>
              <CardDescription>
                Provide plot/survey number, village, or district to search land records
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="plotNumber">Plot/Survey Number</Label>
                    <Input
                      id="plotNumber"
                      name="plotNumber"
                      placeholder="e.g., 123/A or SV-2024-001"
                      value={formData.plotNumber}
                      onChange={handleInputChange}
                      disabled={isSearching}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="village">Village/Area</Label>
                    <Input
                      id="village"
                      name="village"
                      placeholder="e.g., Whitefield"
                      value={formData.village}
                      onChange={handleInputChange}
                      disabled={isSearching}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="district">District</Label>
                    <Input
                      id="district"
                      name="district"
                      placeholder="e.g., Bangalore Urban"
                      value={formData.district}
                      onChange={handleInputChange}
                      disabled={isSearching}
                    />
                  </div>
                </div>

                <div className="bg-muted/50 border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Try these examples:</strong>
                    <br />
                    • Plot: 123/A, Village: Whitefield, District: Bangalore Urban
                    <br />
                    • Plot: 789/C (Suspicious case)
                    <br />
                    • Plot: 202/E (Invalid case)
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSearching}
                    className="flex-1"
                  >
                    {isSearching ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 mr-2" />
                        Verify Land
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleClear}
                    disabled={isSearching}
                  >
                    Clear
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};