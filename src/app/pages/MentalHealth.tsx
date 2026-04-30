import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Brain, Music, Gamepad2, Play, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface MediaItem {
  title: string;
  description: string;
  duration?: string;
  category: string;
}

export default function MentalHealth() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('meditation');

  const meditationVideos: MediaItem[] = [
    { title: '10-Minute Morning Meditation', description: 'Start your day with peaceful mindfulness', duration: '10:00', category: 'Morning' },
    { title: 'Deep Breathing Exercises', description: 'Reduce stress and anxiety with breathing techniques', duration: '8:30', category: 'Breathing' },
    { title: 'Body Scan Meditation', description: 'Release tension from head to toe', duration: '15:00', category: 'Relaxation' },
    { title: 'Loving-Kindness Meditation', description: 'Cultivate compassion and inner peace', duration: '12:00', category: 'Mindfulness' },
    { title: 'Sleep Meditation', description: 'Guided meditation for better sleep', duration: '20:00', category: 'Sleep' },
    { title: 'Stress Relief Meditation', description: 'Quick relief from daily stress', duration: '7:00', category: 'Stress Relief' }
  ];

  const workoutMusic: MediaItem[] = [
    { title: 'High Energy Workout Mix', description: 'Pumping beats to keep you motivated', duration: '45:00', category: 'Cardio' },
    { title: 'Yoga & Stretching Playlist', description: 'Calming music for your yoga practice', duration: '30:00', category: 'Yoga' },
    { title: 'Running Motivation', description: 'Perfect tempo for your morning run', duration: '60:00', category: 'Running' },
    { title: 'Strength Training Power', description: 'Heavy beats for heavy lifts', duration: '40:00', category: 'Strength' },
    { title: 'Cooldown & Recovery', description: 'Soothing sounds for post-workout', duration: '20:00', category: 'Recovery' },
    { title: 'HIIT Interval Training', description: 'Music synced with workout intervals', duration: '30:00', category: 'HIIT' }
  ];

  const inspirationalVideos: MediaItem[] = [
    { title: 'Journey to Wellness', description: 'Real stories of transformation and success', duration: '12:00', category: 'Motivation' },
    { title: 'Never Give Up', description: 'Powerful motivational speech', duration: '8:00', category: 'Inspiration' },
    { title: 'Healthy Aging Tips', description: 'Expert advice for older adults', duration: '15:00', category: 'Senior Health' },
    { title: 'Mindful Living', description: 'How to incorporate mindfulness daily', duration: '10:00', category: 'Lifestyle' },
    { title: 'Overcoming Challenges', description: 'Stories of resilience and strength', duration: '14:00', category: 'Motivation' },
    { title: 'Spiritual Wisdom', description: 'Ancient wisdom for modern life', duration: '18:00', category: 'Spirituality' }
  ];

  const mentalGames = [
    { title: 'Memory Match', description: 'Test and improve your memory with card matching', category: 'Memory' },
    { title: 'Sudoku Puzzle', description: 'Classic number puzzle for logical thinking', category: 'Logic' },
    { title: 'Word Search', description: 'Find hidden words to boost vocabulary', category: 'Word Games' },
    { title: 'Brain Teasers', description: 'Challenge yourself with riddles and puzzles', category: 'Problem Solving' },
    { title: 'Color Match', description: 'Quick reflexes game for focus improvement', category: 'Reflexes' },
    { title: 'Pattern Recognition', description: 'Identify patterns to enhance cognitive skills', category: 'Cognitive' }
  ];

  return (
    <div className="min-h-screen pb-8">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Mental Wellness Hub</h1>
              <p className="text-gray-600 mt-1">
                Take care of your mind with meditation, music, inspiration, and fun activities
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Badge variant="secondary" className="text-base px-4 py-2">
              Mind & Body Balance
            </Badge>
            <Badge className="text-base px-4 py-2">
              Stress Relief
            </Badge>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-8 rounded-xl overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1767611123906-04a7f3cb7e5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIweW9nYSUyMHBlYWNlJTIwbWluZGZ1bG5lc3N8ZW58MXx8fHwxNzcxNjY3OTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Meditation and mindfulness"
            className="w-full h-64 object-cover"
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="meditation">
              <Sparkles className="w-4 h-4 mr-2" />
              Meditation
            </TabsTrigger>
            <TabsTrigger value="music">
              <Music className="w-4 h-4 mr-2" />
              Music
            </TabsTrigger>
            <TabsTrigger value="videos">
              <Play className="w-4 h-4 mr-2" />
              Videos
            </TabsTrigger>
            <TabsTrigger value="games">
              <Gamepad2 className="w-4 h-4 mr-2" />
              Games
            </TabsTrigger>
          </TabsList>

          {/* Meditation Tab */}
          <TabsContent value="meditation">
            <Card>
              <CardHeader>
                <CardTitle>Meditation & Mindfulness</CardTitle>
                <CardDescription>
                  Guided meditation sessions to reduce stress and improve mental clarity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {meditationVideos.map((video, index) => (
                    <div key={index} className="p-4 rounded-lg border bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{video.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{video.description}</p>
                          <Badge variant="secondary" className="text-xs">{video.category}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <span className="text-sm text-gray-500">{video.duration}</span>
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                          <Play className="w-4 h-4 mr-1" />
                          Play
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Music Tab */}
          <TabsContent value="music">
            <Card>
              <CardHeader>
                <CardTitle>Workout & Relaxation Music</CardTitle>
                <CardDescription>
                  Curated playlists to enhance your workout or help you relax
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {workoutMusic.map((music, index) => (
                    <div key={index} className="p-4 rounded-lg border bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{music.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{music.description}</p>
                          <Badge variant="secondary" className="text-xs">{music.category}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <span className="text-sm text-gray-500">{music.duration}</span>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Music className="w-4 h-4 mr-1" />
                          Listen
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <Card>
              <CardHeader>
                <CardTitle>Inspirational & Educational Videos</CardTitle>
                <CardDescription>
                  Motivational content, spiritual wisdom, and health tips for all ages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {inspirationalVideos.map((video, index) => (
                    <div key={index} className="p-4 rounded-lg border bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{video.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{video.description}</p>
                          <Badge variant="secondary" className="text-xs">{video.category}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <span className="text-sm text-gray-500">{video.duration}</span>
                        <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                          <Play className="w-4 h-4 mr-1" />
                          Watch
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Games Tab */}
          <TabsContent value="games">
            <Card>
              <CardHeader>
                <CardTitle>Brain Training Games</CardTitle>
                <CardDescription>
                  Fun games and activities to keep your mind sharp and engaged
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mentalGames.map((game, index) => (
                    <div key={index} className="p-4 rounded-lg border bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{game.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{game.description}</p>
                          <Badge variant="secondary" className="text-xs">{game.category}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-end mt-3 pt-3 border-t">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <Gamepad2 className="w-4 h-4 mr-1" />
                          Play Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Mental Health Tips */}
        <Card className="mt-8 border-2 border-purple-200 bg-purple-50">
          <CardHeader>
            <CardTitle>Mental Health Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Practice mindfulness for 10-15 minutes daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Maintain social connections with friends and family</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Get adequate sleep (7-9 hours for adults)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Engage in activities you enjoy and find meaningful</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Limit screen time and take regular breaks</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Don't hesitate to seek professional help when needed</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
