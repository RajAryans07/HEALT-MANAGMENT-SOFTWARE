import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Calculator, TrendingUp, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function BMICalculator() {
  const navigate = useNavigate();
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');
  const [healthTips, setHealthTips] = useState<string[]>([]);

  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      return;
    }

    const heightInMeters = h / 100;
    const calculatedBmi = w / (heightInMeters * heightInMeters);
    const roundedBmi = parseFloat(calculatedBmi.toFixed(1));
    setBmi(roundedBmi);

    let bmiCategory = '';
    let tips: string[] = [];

    if (calculatedBmi < 18.5) {
      bmiCategory = 'Underweight';
      tips = [
        'Increase calorie intake with nutrient-dense foods',
        'Eat more frequently throughout the day',
        'Include protein-rich foods in every meal',
        'Consider strength training to build muscle mass',
        'Consult a nutritionist for personalized meal plans'
      ];
    } else if (calculatedBmi >= 18.5 && calculatedBmi < 25) {
      bmiCategory = 'Normal Weight';
      tips = [
        'Maintain your current healthy lifestyle',
        'Continue with balanced diet and regular exercise',
        'Stay hydrated with adequate water intake',
        'Get 7-9 hours of quality sleep',
        'Regular health check-ups to monitor wellness'
      ];
    } else if (calculatedBmi >= 25 && calculatedBmi < 30) {
      bmiCategory = 'Overweight';
      tips = [
        'Create a calorie deficit through diet and exercise',
        'Increase physical activity to 150+ minutes per week',
        'Reduce portion sizes and avoid processed foods',
        'Stay consistent with your fitness routine',
        'Track your progress and set realistic goals'
      ];
    } else {
      bmiCategory = 'Obese';
      tips = [
        'Consult with healthcare professionals for guidance',
        'Start with low-impact exercises like walking',
        'Focus on gradual, sustainable weight loss',
        'Address any underlying health conditions',
        'Consider joining a support group or program'
      ];
    }

    setCategory(bmiCategory);
    setHealthTips(tips);
  };

  const getBmiColor = () => {
    if (!bmi) return 'gray';
    if (bmi < 18.5) return 'blue';
    if (bmi >= 18.5 && bmi < 25) return 'green';
    if (bmi >= 25 && bmi < 30) return 'orange';
    return 'red';
  };

  const colorClasses: Record<string, string> = {
    blue: 'from-blue-500 to-cyan-500',
    green: 'from-green-500 to-emerald-500',
    orange: 'from-orange-500 to-amber-500',
    red: 'from-red-500 to-rose-500',
    gray: 'from-gray-500 to-slate-500'
  };

  return (
    <div className="min-h-screen pb-8">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">BMI Calculator</h1>
              <p className="text-gray-600 mt-1">
                Calculate your Body Mass Index and get personalized health insights
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Calculator Card */}
          <Card>
            <CardHeader>
              <CardTitle>Enter Your Measurements</CardTitle>
              <CardDescription>
                Input your height and weight to calculate BMI
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="170"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  min="50"
                  max="300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="70"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  min="20"
                  max="500"
                />
              </div>

              <Button onClick={calculateBMI} className="w-full" size="lg">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate BMI
              </Button>
            </CardContent>
          </Card>

          {/* Results Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your BMI Result</CardTitle>
              <CardDescription>
                {bmi ? 'Based on your measurements' : 'Enter your details to see results'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {bmi ? (
                <div className="space-y-4">
                  <div className={`p-6 rounded-xl bg-gradient-to-r ${colorClasses[getBmiColor()]} text-white text-center`}>
                    <div className="text-6xl font-bold mb-2">{bmi}</div>
                    <div className="text-xl font-semibold">{category}</div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      BMI Categories
                    </h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between items-center p-2 rounded bg-blue-50">
                        <span>Underweight</span>
                        <Badge variant="secondary">{'< 18.5'}</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-green-50">
                        <span>Normal Weight</span>
                        <Badge variant="secondary">18.5 - 24.9</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-orange-50">
                        <span>Overweight</span>
                        <Badge variant="secondary">25 - 29.9</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-red-50">
                        <span>Obese</span>
                        <Badge variant="secondary">{'≥ 30'}</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Enter your height and weight above to calculate your BMI and receive personalized health recommendations.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Health Tips */}
        {bmi && healthTips.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Personalized Health Recommendations</CardTitle>
              <CardDescription>
                Based on your BMI category: {category}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {healthTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 pt-0.5">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* BMI Information */}
        <Card className="mt-6 border-2 border-indigo-200 bg-indigo-50">
          <CardHeader>
            <CardTitle>About BMI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-gray-700">
              <p>
                Body Mass Index (BMI) is a measure of body fat based on height and weight. It provides 
                a general indication of whether you have a healthy body weight for your height.
              </p>
              <p className="font-semibold">Important Notes:</p>
              <ul className="space-y-2 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>BMI doesn't directly measure body fat percentage</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>Athletes may have high BMI due to muscle mass</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>BMI calculations may vary for different age groups</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>Always consult healthcare professionals for medical advice</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
