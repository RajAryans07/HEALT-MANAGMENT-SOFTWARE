import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Apple, Salad, Beef, Cookie } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { projectId } from '/utils/supabase/info';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface UserProfile {
  height: number;
  weight: number;
}

export default function DietPlan() {
  const navigate = useNavigate();
  const [bmiCategory, setBmiCategory] = useState<string>('');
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
    } else if (bmi >= 18.5 && bmi < 25) {
      setBmiCategory('normal');
    } else {
      setBmiCategory('overweight');
    }
  };

  const dietPlans = {
    underweight: {
      title: 'Weight Gain Diet Plan',
      description: 'High-calorie, nutrient-rich meals to help you gain healthy weight',
      dailyCalories: '2800-3200 kcal',
      meals: [
        {
          name: 'Breakfast',
          time: '7:00 - 8:00 AM',
          items: [
            '3 whole eggs (scrambled or boiled)',
            '2 slices whole wheat bread with peanut butter',
            '1 banana',
            '1 glass whole milk',
            'Handful of nuts (almonds, walnuts)'
          ]
        },
        {
          name: 'Mid-Morning Snack',
          time: '10:00 - 11:00 AM',
          items: [
            'Protein smoothie (banana, oats, protein powder, milk)',
            'Energy bar or granola bar'
          ]
        },
        {
          name: 'Lunch',
          time: '1:00 - 2:00 PM',
          items: [
            'Brown rice (2 cups)',
            'Grilled chicken breast or fish (200g)',
            'Mixed vegetable curry',
            'Yogurt with honey',
            'Fresh fruit salad'
          ]
        },
        {
          name: 'Evening Snack',
          time: '5:00 - 6:00 PM',
          items: [
            'Cheese sandwich',
            'Fresh fruit juice',
            'Handful of dry fruits'
          ]
        },
        {
          name: 'Dinner',
          time: '8:00 - 9:00 PM',
          items: [
            'Whole wheat pasta or quinoa',
            'Lean meat or tofu (150g)',
            'Steamed vegetables',
            'Sweet potato',
            '1 glass milk before bed'
          ]
        }
      ]
    },
    normal: {
      title: 'Balanced Maintenance Diet',
      description: 'Well-balanced meals to maintain your healthy weight',
      dailyCalories: '2000-2400 kcal',
      meals: [
        {
          name: 'Breakfast',
          time: '7:00 - 8:00 AM',
          items: [
            'Oatmeal with berries and honey',
            '2 boiled eggs',
            'Green tea or black coffee',
            'Orange or apple'
          ]
        },
        {
          name: 'Mid-Morning Snack',
          time: '10:00 - 11:00 AM',
          items: [
            'Greek yogurt',
            'Handful of mixed nuts',
            'Fresh fruit'
          ]
        },
        {
          name: 'Lunch',
          time: '1:00 - 2:00 PM',
          items: [
            'Brown rice or whole wheat roti (2 pieces)',
            'Grilled fish or chicken (150g)',
            'Mixed vegetable salad',
            'Lentil soup (dal)',
            'Buttermilk'
          ]
        },
        {
          name: 'Evening Snack',
          time: '5:00 - 6:00 PM',
          items: [
            'Green smoothie or herbal tea',
            'Whole grain crackers',
            'Hummus or avocado spread'
          ]
        },
        {
          name: 'Dinner',
          time: '8:00 - 9:00 PM',
          items: [
            'Grilled vegetables',
            'Lean protein (fish, chicken, or tofu 120g)',
            'Quinoa or brown rice (1 cup)',
            'Green salad',
            'Fruit for dessert'
          ]
        }
      ]
    },
    overweight: {
      title: 'Weight Loss Diet Plan',
      description: 'Low-calorie, high-protein meals to support healthy weight loss',
      dailyCalories: '1500-1800 kcal',
      meals: [
        {
          name: 'Breakfast',
          time: '7:00 - 8:00 AM',
          items: [
            'Vegetable omelette (2 eggs)',
            '1 slice whole wheat toast',
            'Green tea',
            'Apple or berries'
          ]
        },
        {
          name: 'Mid-Morning Snack',
          time: '10:00 - 11:00 AM',
          items: [
            'Low-fat yogurt',
            'Cucumber or carrot sticks',
            'Green tea'
          ]
        },
        {
          name: 'Lunch',
          time: '1:00 - 2:00 PM',
          items: [
            'Grilled chicken salad with lots of greens',
            'Brown rice (1/2 cup)',
            'Clear vegetable soup',
            'Steamed broccoli',
            'Lemon water'
          ]
        },
        {
          name: 'Evening Snack',
          time: '5:00 - 6:00 PM',
          items: [
            'Herbal tea',
            'Handful of almonds (10-12)',
            'Apple or orange'
          ]
        },
        {
          name: 'Dinner',
          time: '7:00 - 8:00 PM',
          items: [
            'Grilled fish or tofu (120g)',
            'Large mixed vegetable salad',
            'Steamed vegetables',
            'Vegetable soup',
            'No carbs after 7 PM'
          ]
        }
      ]
    }
  };

  const currentPlan = dietPlans[bmiCategory as keyof typeof dietPlans];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!currentPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Unable to load diet plan</p>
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
            <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500">
              <Apple className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">{currentPlan.title}</h1>
              <p className="text-gray-600 mt-1">{currentPlan.description}</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Badge variant="secondary" className="text-base px-4 py-2">
              Daily Target: {currentPlan.dailyCalories}
            </Badge>
            <Badge className="text-base px-4 py-2 capitalize">
              BMI Category: {bmiCategory}
            </Badge>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-8 rounded-xl overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1670164747721-d3500ef757a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMG51dHJpdGlvbiUyMGRpZXR8ZW58MXx8fHwxNzcxNjY3OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Healthy food nutrition"
            className="w-full h-64 object-cover"
          />
        </div>

        <Tabs defaultValue={currentPlan.meals[0].name.toLowerCase()} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            {currentPlan.meals.map((meal) => (
              <TabsTrigger key={meal.name} value={meal.name.toLowerCase()}>
                {meal.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {currentPlan.meals.map((meal, index) => (
            <TabsContent key={meal.name} value={meal.name.toLowerCase()}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{meal.name}</CardTitle>
                      <CardDescription className="text-base mt-2">{meal.time}</CardDescription>
                    </div>
                    <div className="p-3 rounded-full bg-green-100">
                      {index === 0 && <Cookie className="w-6 h-6 text-green-600" />}
                      {index === 1 && <Apple className="w-6 h-6 text-green-600" />}
                      {index === 2 && <Beef className="w-6 h-6 text-green-600" />}
                      {index === 3 && <Salad className="w-6 h-6 text-green-600" />}
                      {index === 4 && <Beef className="w-6 h-6 text-green-600" />}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {meal.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-semibold">
                          {i + 1}
                        </span>
                        <span className="text-gray-700 pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Additional Tips */}
        <Card className="mt-8 border-2 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle>Important Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Drink at least 8-10 glasses of water daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Avoid processed foods and sugary drinks</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Eat slowly and chew your food properly</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Include a variety of colorful fruits and vegetables</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Consult with a nutritionist for personalized advice</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
