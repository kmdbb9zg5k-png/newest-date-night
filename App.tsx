import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ActivitySelector from './components/ActivitySelector';
import MoodSection from './components/MoodSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import SelectedDrawer from './components/SelectedDrawer';
import AmbientBackground from './components/AmbientBackground';
import ConfirmationOverlay from './components/ConfirmationOverlay';

export interface Activity {
  id: string;
  title: string;
  emoji: string;
  description: string;
  category: string;
  intensity: 'gentle' | 'moderate' | 'adventurous';
  color: string;
}

function App() {
  const [selectedActivities, setSelectedActivities] = useState<Activity[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleActivity = useCallback((activity: Activity) => {
    setSelectedActivities(prev => {
      const exists = prev.find(a => a.id === activity.id);
      if (exists) return prev.filter(a => a.id !== activity.id);
      return [...prev, activity];
    });
  }, []);

  const removeActivity = useCallback((id: string) => {
    setSelectedActivities(prev => prev.filter(a => a.id !== id));
  }, []);

  const handleConfirm = useCallback(async () => {
    if (selectedActivities.length === 0 || submitting) return;
    setSubmitting(true);

    try {
      // Build a clean, flat payload for Formspree
      const activityList = selectedActivities
        .map((a, i) => `${i + 1}. ${a.title} (${a.category} — ${a.intensity})`)
        .join('\n');

      const payload = {
        _subject: 'New Saturday Night Picks',
        message: activityList,
        activities: selectedActivities.map(a => a.title).join(', '),
        total: selectedActivities.length,
        details: JSON.stringify(
          selectedActivities.map((a, i) => ({
            order: i + 1,
            title: a.title,
            category: a.category,
            intensity: a.intensity,
          }))
        ),
      };

      const response = await fetch('https://formspree.io/f/mwlebwjk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setConfirmed(true);
        setDrawerOpen(false);
      } else {
        // Log error for debugging but still show confirmation
        console.error('Formspree error:', response.status);
        setConfirmed(true);
        setDrawerOpen(false);
      }
    } catch (error) {
      // Log error for debugging but still show confirmation
      console.error('Network error:', error);
      setConfirmed(true);
      setDrawerOpen(false);
    } finally {
      setSubmitting(false);
    }
  }, [selectedActivities, submitting]);

  const handleReset = useCallback(() => {
    setConfirmed(false);
    setSelectedActivities([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#08080d] text-white relative">
      <AmbientBackground scrollY={scrollY} />

      {confirmed ? (
        <ConfirmationOverlay
          activities={selectedActivities}
          onReset={handleReset}
        />
      ) : (
        <>
          <Navbar
            selectedCount={selectedActivities.length}
            onOpenDrawer={() => setDrawerOpen(true)}
          />
          <Hero selectedCount={selectedActivities.length} />
          <ActivitySelector
            selectedActivities={selectedActivities}
            onToggle={toggleActivity}
          />
          <MoodSection />
          <FinalCTA
            selectedCount={selectedActivities.length}
            onOpenDrawer={() => setDrawerOpen(true)}
          />
          <Footer />
          <SelectedDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            activities={selectedActivities}
            onRemove={removeActivity}
            onConfirm={handleConfirm}
            submitting={submitting}
          />
        </>
      )}
    </div>
  );
}

export default App;
