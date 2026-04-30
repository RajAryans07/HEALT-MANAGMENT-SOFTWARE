import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { toast } from 'sonner';
import { 
  Activity, 
  Footprints, 
  Droplets, 
  Flame, 
  Moon, 
  LogOut,
  Apple,
  Dumbbell,
  Brain,
  TrendingUp,
  User
} from 'lucide-react';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { supabase } from '../lib/supabaseClient';
import MetricCard from '../components/MetricCard';
import UpdateMetricsDialog from '../components/UpdateMetricsDialog';

interface UserProfile {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  diseases: string;
}

interface Metrics {
  steps: number;
  water: number;
  calories: number;
  sleep: number;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [metrics, setMetrics] = useState<Metrics>({ steps: 0, water: 0, calories: 0, sleep: 0 });
  const [bmi, setBmi] = useState<number>(0);
  const [bmiCategory, setBmiCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate('/login');
        return;
      }
      
      await fetchProfile(session.access_token);
      await fetchMetrics(session.access_token);
    } catch (error) {
      console.error('Auth check error:', error);
      navigate('/login');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProfile = async (accessToken: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ef65071b/profile`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();
      
      if (response.ok && data.profile) {
        setProfile(data.profile);
        calculateBMI(data.profile.height, data.profile.weight);
      } else {
        console.error('Failed to fetch profile:', data.error);
        toast.error('Failed to load profile');
      }
    } catch (error) {
      console.error('Fetch profile error:', error);
      toast.error('Failed to load profile');
    }
  };

  const fetchMetrics = async (accessToken: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ef65071b/metrics`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();
      
      if (response.ok && data.metrics) {
        setMetrics(data.metrics);
      }
    } catch (error) {
      console.error('Fetch metrics error:', error);
    }
  };

  const calculateBMI = (height: number, weight: number) => {
    const heightInMeters = height / 100;
    const calculatedBmi = weight / (heightInMeters * heightInMeters);
    setBmi(parseFloat(calculatedBmi.toFixed(1)));
    
    if (calculatedBmi < 18.5) {
      setBmiCategory('Underweight');
    } else if (calculatedBmi >= 18.5 && calculatedBmi < 25) {
      setBmiCategory('Normal Weight');
    } else if (calculatedBmi >= 25 && calculatedBmi < 30) {
      setBmiCategory('Overweight');
    } else {
      setBmiCategory('Obese');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('access_token');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleMetricsUpdate = async (updatedMetrics: Metrics) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ef65071b/metrics`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          },
          body: JSON.stringify(updatedMetrics)
        }
      );

      if (response.ok) {
        setMetrics(updatedMetrics);
        toast.success('Metrics updated successfully');
      } else {
        const data = await response.json();
        console.error('Update metrics error:', data.error);
        toast.error('Failed to update metrics');
      }
    } catch (error) {
      console.error('Update metrics error:', error);
      toast.error('Failed to update metrics');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 animate-spin mx-auto text-blue-600" />
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-green-500">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  ShapeUpHub
                </h1>
                <p className="text-sm text-gray-600">Welcome back, {profile?.name}!</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* BMI Card */}
        <Card className="mb-8 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              Your BMI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2">{bmi}</div>
                <p className="text-lg font-semibold text-gray-700">{bmiCategory}</p>
                <p className="text-sm text-gray-500 mt-1">Body Mass Index</p>
              </div>
              <div className="flex flex-col justify-center">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Height:</span>
                    <span className="font-semibold">{profile?.height} cm</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Weight:</span>
                    <span className="font-semibold">{profile?.weight} kg</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Age:</span>
                    <span className="font-semibold">{profile?.age} years</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Button onClick={() => navigate('/diet-plan')} className="w-full">
                  <Apple className="w-4 h-4 mr-2" />
                  View Diet Plan
                </Button>
                <Button onClick={() => navigate('/exercise')} variant="outline" className="w-full">
                  <Dumbbell className="w-4 h-4 mr-2" />
                  Exercise Routine
                </Button>
                <Button onClick={() => navigate('/bmi-calculator')} variant="outline" className="w-full">
                  <User className="w-4 h-4 mr-2" />
                  BMI Calculator
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Metrics */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Today's Activity</h2>
          <UpdateMetricsDialog currentMetrics={metrics} onUpdate={handleMetricsUpdate} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Steps"
            value={metrics.steps}
            goal={10000}
            icon={<Footprints className="w-6 h-6" />}
            color="blue"
            unit="steps"
          />
          <MetricCard
            title="Water Intake"
            value={metrics.water}
            goal={8}
            icon={<Droplets className="w-6 h-6" />}
            color="cyan"
            unit="glasses"
          />
          <MetricCard
            title="Calories Burned"
            value={metrics.calories}
            goal={2000}
            icon={<Flame className="w-6 h-6" />}
            color="orange"
            unit="kcal"
          />
          <MetricCard
            title="Sleep"
            value={metrics.sleep}
            goal={8}
            icon={<Moon className="w-6 h-6" />}
            color="purple"
            unit="hours"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/mental-health')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-600" />
                Mental Wellness
              </CardTitle>
              <CardDescription>
                Meditation, music, games, and relaxation content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Explore Mental Health Resources
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-green-600" />
                Health Summary
              </CardTitle>
              <CardDescription>
                Your weekly progress overview
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Weekly Goal Completion</span>
                    <span className="font-semibold">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <p className="text-sm text-gray-600">
                  Keep up the great work! You're making excellent progress toward your fitness goals.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
