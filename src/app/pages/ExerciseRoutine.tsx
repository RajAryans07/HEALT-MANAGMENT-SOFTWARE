import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Dumbbell, Zap, Flame } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { projectId } from '/utils/supabase/info';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  description: string;
}

interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export default function ExerciseRoutine() {
  const navigate = useNavigate();
  const [bmiCategory, setBmiCategory] = useState<string>('');
  const [fitnessLevel, setFitnessLevel] = useState<string>('intermediate');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/login');
        return;
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ef65071b/profile`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`
          }
        }
      );

      const data = await response.json();
      
      if (response.ok && data.profile) {
        calculateBMI(data.profile.height, data.profile.weight);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateBMI = (height: number, weight: number) => {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    if (bmi < 18.5) {
      setBmiCategory('underweight');
      setFitnessLevel('beginner');
    } else if (bmi >= 18.5 && bmi < 25) {
      setBmiCategory('normal');
      setFitnessLevel('intermediate');
    } else {
      setBmiCategory('overweight');
      setFitnessLevel('beginner');
    }
  };

  const workoutPrograms = {
    beginner: {
      title: 'Beginner Workout Program',
      description: 'Start your fitness journey with these foundational exercises',
      frequency: '3-4 days per week',
      duration: '30-45 minutes per session',
      workouts: [
        {
          day: 'Day 1',
          focus: 'Full Body',
          exercises: [
            { name: 'Bodyweight Squats', sets: '3', reps: '10-12', rest: '60s', description: 'Stand with feet shoulder-width apart, lower down as if sitting' },
            { name: 'Push-ups (Modified)', sets: '3', reps: '8-10', rest: '60s', description: 'On knees or against wall, maintain straight body line' },
            { name: 'Plank Hold', sets: '3', reps: '20-30s', rest: '60s', description: 'Hold straight body position on forearms' },
            { name: 'Walking Lunges', sets: '3', reps: '10 each leg', rest: '60s', description: 'Step forward and lower back knee toward ground' },
            { name: 'Arm Circles', sets: '2', reps: '15 each direction', rest: '30s', description: 'Extend arms and make circular motions' }
          ]
        },
        {
          day: 'Day 2',
          focus: 'Cardio & Core',
          exercises: [
            { name: 'Brisk Walking', sets: '1', reps: '20-30 min', rest: '-', description: 'Maintain steady pace, swing arms naturally' },
            { name: 'Mountain Climbers', sets: '3', reps: '10 each leg', rest: '60s', description: 'From plank position, alternate bringing knees to chest' },
            { name: 'Bicycle Crunches', sets: '3', reps: '15 each side', rest: '60s', description: 'Lying on back, alternate elbow to opposite knee' },
            { name: 'Bird Dogs', sets: '3', reps: '10 each side', rest: '60s', description: 'On hands and knees, extend opposite arm and leg' },
            { name: 'Standing Knee Raises', sets: '3', reps: '15 each leg', rest: '45s', description: 'Lift knee to hip height, alternating legs' }
          ]
        },
        {
          day: 'Day 3',
          focus: 'Lower Body & Stretching',
          exercises: [
            { name: 'Wall Sit', sets: '3', reps: '30-45s', rest: '60s', description: 'Back against wall, thighs parallel to ground' },
            { name: 'Glute Bridges', sets: '3', reps: '12-15', rest: '60s', description: 'Lying on back, lift hips toward ceiling' },
            { name: 'Calf Raises', sets: '3', reps: '15-20', rest: '45s', description: 'Rise up on toes, lower slowly' },
            { name: 'Leg Swings', sets: '2', reps: '15 each leg', rest: '30s', description: 'Hold support, swing leg forward and back' },
            { name: 'Full Body Stretch Routine', sets: '1', reps: '10 min', rest: '-', description: 'Focus on major muscle groups, hold each 30s' }
          ]
        }
      ]
    },
    intermediate: {
      title: 'Intermediate Workout Program',
      description: 'Build strength and endurance with progressive exercises',
      frequency: '4-5 days per week',
      duration: '45-60 minutes per session',
      workouts: [
        {
          day: 'Day 1',
          focus: 'Upper Body',
          exercises: [
            { name: 'Push-ups', sets: '4', reps: '12-15', rest: '60s', description: 'Standard form, chest touches ground' },
            { name: 'Pull-ups/Assisted', sets: '4', reps: '8-10', rest: '90s', description: 'Grip bar shoulder-width, pull chin above bar' },
            { name: 'Dumbbell Shoulder Press', sets: '4', reps: '10-12', rest: '60s', description: 'Press weights overhead from shoulder height' },
            { name: 'Dips', sets: '3', reps: '10-12', rest: '60s', description: 'On parallel bars or bench, lower and press up' },
            { name: 'Bicep Curls', sets: '3', reps: '12-15', rest: '45s', description: 'Curl dumbbells to shoulder, control descent' }
          ]
        },
        {
          day: 'Day 2',
          focus: 'Lower Body',
          exercises: [
            { name: 'Barbell Squats', sets: '4', reps: '10-12', rest: '90s', description: 'Bar on upper back, squat to parallel' },
            { name: 'Romanian Deadlifts', sets: '4', reps: '10-12', rest: '90s', description: 'Hinge at hips, keep back straight' },
            { name: 'Bulgarian Split Squats', sets: '3', reps: '10 each leg', rest: '60s', description: 'Rear foot elevated, squat on front leg' },
            { name: 'Leg Press', sets: '4', reps: '12-15', rest: '60s', description: 'Push platform away, control return' },
            { name: 'Calf Raises', sets: '4', reps: '15-20', rest: '45s', description: 'Rise on toes, pause at top' }
          ]
        },
        {
          day: 'Day 3',
          focus: 'Cardio & HIIT',
          exercises: [
            { name: 'Running/Jogging', sets: '1', reps: '30 min', rest: '-', description: 'Maintain moderate to high intensity' },
            { name: 'Burpees', sets: '4', reps: '10-15', rest: '60s', description: 'Full sequence: squat, plank, push-up, jump' },
            { name: 'Jump Squats', sets: '4', reps: '12-15', rest: '60s', description: 'Explosive jump from squat position' },
            { name: 'High Knees', sets: '4', reps: '30s', rest: '30s', description: 'Run in place, bring knees to hip height' },
            { name: 'Box Jumps', sets: '3', reps: '10-12', rest: '90s', description: 'Jump onto elevated platform, step down' }
          ]
        },
        {
          day: 'Day 4',
          focus: 'Core & Abs',
          exercises: [
            { name: 'Hanging Leg Raises', sets: '4', reps: '12-15', rest: '60s', description: 'Hang from bar, raise legs to 90 degrees' },
            { name: 'Russian Twists', sets: '4', reps: '20 total', rest: '45s', description: 'Seated, rotate torso side to side' },
            { name: 'Plank with Shoulder Taps', sets: '3', reps: '20 total', rest: '60s', description: 'In plank, alternate tapping opposite shoulder' },
            { name: 'Ab Wheel Rollouts', sets: '3', reps: '10-12', rest: '60s', description: 'Roll forward maintaining core tension' },
            { name: 'Side Plank', sets: '3', reps: '45s each', rest: '45s', description: 'Hold side position on one forearm' }
          ]
        }
      ]
    },
    advanced: {
      title: 'Advanced Workout Program',
      description: 'Intense training for experienced fitness enthusiasts',
      frequency: '5-6 days per week',
      duration: '60-90 minutes per session',
      workouts: [
        {
          day: 'Day 1',
          focus: 'Chest & Triceps',
          exercises: [
            { name: 'Bench Press', sets: '5', reps: '8-10', rest: '90s', description: 'Heavy weight, bar to chest, explosive press' },
            { name: 'Incline Dumbbell Press', sets: '4', reps: '10-12', rest: '75s', description: '30-45 degree incline, full range of motion' },
            { name: 'Dips (Weighted)', sets: '4', reps: '10-12', rest: '75s', description: 'Add weight belt or plate, deep dips' },
            { name: 'Cable Flyes', sets: '4', reps: '12-15', rest: '60s', description: 'Control the weight, squeeze at center' },
            { name: 'Tricep Rope Pushdowns', sets: '4', reps: '12-15', rest: '45s', description: 'Full extension, control the negative' },
            { name: 'Overhead Tricep Extension', sets: '3', reps: '12-15', rest: '45s', description: 'Dumbbell or cable, behind head' }
          ]
        },
        {
          day: 'Day 2',
          focus: 'Back & Biceps',
          exercises: [
            { name: 'Deadlifts', sets: '5', reps: '6-8', rest: '2 min', description: 'Heavy weight, maintain neutral spine' },
            { name: 'Pull-ups (Weighted)', sets: '4', reps: '8-10', rest: '90s', description: 'Add weight, full range of motion' },
            { name: 'Barbell Rows', sets: '4', reps: '10-12', rest: '75s', description: 'Pull to lower chest, squeeze shoulder blades' },
            { name: 'Lat Pulldowns', sets: '4', reps: '12-15', rest: '60s', description: 'Pull to upper chest, control the weight' },
            { name: 'Barbell Curls', sets: '4', reps: '10-12', rest: '60s', description: 'Strict form, no swinging' },
            { name: 'Hammer Curls', sets: '4', reps: '12-15', rest: '45s', description: 'Neutral grip, alternate or together' }
          ]
        },
        {
          day: 'Day 3',
          focus: 'Legs & Glutes',
          exercises: [
            { name: 'Barbell Back Squats', sets: '5', reps: '8-10', rest: '2 min', description: 'Heavy weight, below parallel depth' },
            { name: 'Front Squats', sets: '4', reps: '10-12', rest: '90s', description: 'Bar in front rack, upright torso' },
            { name: 'Romanian Deadlifts', sets: '4', reps: '10-12', rest: '75s', description: 'Hip hinge, feel hamstring stretch' },
            { name: 'Bulgarian Split Squats', sets: '4', reps: '10 each', rest: '60s', description: 'Weighted, deep range of motion' },
            { name: 'Leg Curls', sets: '4', reps: '12-15', rest: '45s', description: 'Control both concentric and eccentric' },
            { name: 'Walking Lunges', sets: '3', reps: '15 each', rest: '60s', description: 'Holding dumbbells, long strides' }
          ]
        },
        {
          day: 'Day 4',
          focus: 'Shoulders & Arms',
          exercises: [
            { name: 'Military Press', sets: '5', reps: '8-10', rest: '90s', description: 'Barbell overhead press, strict form' },
            { name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '45s', description: 'Raise to shoulder height, control descent' },
            { name: 'Face Pulls', sets: '4', reps: '15-20', rest: '45s', description: 'Pull to face, external rotation' },
            { name: 'Arnold Press', sets: '4', reps: '10-12', rest: '60s', description: 'Rotate dumbbells during press' },
            { name: 'Superset: Bicep & Tricep', sets: '4', reps: '12-15 each', rest: '60s', description: 'Alternate between bicep curls and tricep extensions' },
            { name: 'Cable Curls & Pushdowns', sets: '3', reps: '15-20 each', rest: '45s', description: 'High rep finisher' }
          ]
        }
      ]
    }
  };

  const currentProgram = workoutPrograms[fitnessLevel as keyof typeof workoutPrograms];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500">
              <Dumbbell className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">{currentProgram.title}</h1>
              <p className="text-gray-600 mt-1">{currentProgram.description}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Badge variant="secondary" className="text-base px-4 py-2">
              Frequency: {currentProgram.frequency}
            </Badge>
            <Badge variant="secondary" className="text-base px-4 py-2">
              Duration: {currentProgram.duration}
            </Badge>
            <Badge className="text-base px-4 py-2 capitalize">
              Level: {fitnessLevel}
            </Badge>
          </div>

          <div className="mt-4 flex gap-2">
            <Button 
              variant={fitnessLevel === 'beginner' ? 'default' : 'outline'}
              onClick={() => setFitnessLevel('beginner')}
            >
              Beginner
            </Button>
            <Button 
              variant={fitnessLevel === 'intermediate' ? 'default' : 'outline'}
              onClick={() => setFitnessLevel('intermediate')}
            >
              Intermediate
            </Button>
            <Button 
              variant={fitnessLevel === 'advanced' ? 'default' : 'outline'}
              onClick={() => setFitnessLevel('advanced')}
            >
              Advanced
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-8 rounded-xl overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1750521280541-bbf9d813a890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBleGVyY2lzaW5nJTIwd29ya291dCUyMGd5bXxlbnwxfHx8fDE3NzE2Njc5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Person exercising workout"
            className="w-full h-64 object-cover"
          />
        </div>

        <Tabs defaultValue="day-0" className="space-y-6">
          <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${currentProgram.workouts.length}, 1fr)` }}>
            {currentProgram.workouts.map((workout, index) => (
              <TabsTrigger key={index} value={`day-${index}`}>
                {workout.day}
              </TabsTrigger>
            ))}
          </TabsList>

          {currentProgram.workouts.map((workout, index) => (
            <TabsContent key={index} value={`day-${index}`}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{workout.day}</CardTitle>
                      <CardDescription className="text-base mt-2 flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Focus: {workout.focus}
                      </CardDescription>
                    </div>
                    <div className="p-3 rounded-full bg-orange-100">
                      <Flame className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {workout.exercises.map((exercise, i) => (
                      <div key={i} className="p-4 rounded-lg border bg-gray-50">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-lg">{exercise.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
                          </div>
                          <Badge variant="secondary">{i + 1}</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-3">
                          <div className="text-center p-2 bg-white rounded">
                            <p className="text-xs text-gray-500">Sets</p>
                            <p className="font-semibold">{exercise.sets}</p>
                          </div>
                          <div className="text-center p-2 bg-white rounded">
                            <p className="text-xs text-gray-500">Reps</p>
                            <p className="font-semibold">{exercise.reps}</p>
                          </div>
                          <div className="text-center p-2 bg-white rounded">
                            <p className="text-xs text-gray-500">Rest</p>
                            <p className="font-semibold">{exercise.rest}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Workout Tips */}
        <Card className="mt-8 border-2 border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle>Workout Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Always warm up for 5-10 minutes before starting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Focus on proper form over heavy weights</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Stay hydrated throughout your workout</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Cool down and stretch after each session</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Rest days are crucial for muscle recovery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Consult a trainer if you're unsure about any exercise</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
