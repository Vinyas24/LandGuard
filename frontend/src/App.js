import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { HowItWorks } from './components/sections/HowItWorks';
import { Features } from './components/sections/Features';
import { Statistics } from './components/sections/Statistics';
import { VerificationForm } from './components/sections/VerificationForm';
import { ResultsPanel } from './components/sections/ResultsPanel';
import { MapVisualization } from './components/map/MapVisualization';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/sections/Footer';
import './App.css';

const Home = () => {
  const [searchResults, setSearchResults] = useState(null);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleGetStarted = () => {
    document.getElementById('verify')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchResults = (results) => {
    setSearchResults(results);
    setSelectedPlot(results[0] || null);
    setShowResults(true);
    
    // Scroll to results section after a short delay
    setTimeout(() => {
      const resultsSection = document.getElementById('results-section');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handlePlotSelect = (plot) => {
    setSelectedPlot(plot);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onVerifyClick={handleGetStarted} />
      <Hero onGetStarted={handleGetStarted} />
      <HowItWorks />
      <Features />
      <Statistics />
      <VerificationForm onSearchResults={handleSearchResults} />
      
      {/* Results Section */}
      {showResults && searchResults && searchResults.length > 0 && (
        <section id="results-section" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Verification Results
              </h2>
              <p className="text-lg text-muted-foreground">
                Interactive map visualization and detailed property information
              </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Map - Takes 2 columns */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-lg overflow-hidden shadow-lg" style={{ height: '600px' }}>
                  <MapVisualization
                    results={searchResults}
                    selectedPlot={selectedPlot}
                    onPlotSelect={handlePlotSelect}
                  />
                </div>
              </div>
              {/* Results Panel - Takes 1 column */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-lg overflow-hidden shadow-lg" style={{ height: '600px' }}>
                  <ResultsPanel
                    results={searchResults}
                    selectedPlot={selectedPlot}
                    onPlotSelect={handlePlotSelect}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      
      <FAQ />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;