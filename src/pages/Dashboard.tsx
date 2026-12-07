import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useNavigate } from 'react-router-dom';

// Supabase Client
const supabase = createClient(
  'https://ebuttkaamdjiyhfuzlku.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVidXR0a2FhbWRqaXloZnV6bGt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDY0MDcsImV4cCI6MjA4NjMyMjQwN30.mFA4WbNn_13haicfV8URNe5W7nU6zs8Fp8ru6oR6edU'
);

interface Course {
  id: string;
  title: string;
  description: string;
  bunny_video_guid: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      // Get current user
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        navigate('/login');
        return;
      }

      setUser(user);

      // Get user's purchased courses
      const { data: purchases, error: purchasesError } = await supabase
        .from('purchases')
        .select(`
          course_id,
          courses (
            id,
            title,
            description,
            bunny_video_guid
          )
        `)
        .eq('user_id', user.id);

      if (purchasesError) {
        console.error('Error fetching purchases:', purchasesError);
      } else {
        console.log('Purchases data:', purchases);
        // Extract courses from purchases - handle both array and object cases
        const userCourses = purchases?.map((p: any) => {
          // Supabase returns nested data as 'courses' (singular)
          return p.courses;
        }).filter(Boolean) || [];
        
        console.log('User courses:', userCourses);
        setCourses(userCourses);
      }
    } catch (error) {
      console.error('Error:', error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const handleWatchCourse = (courseId: string) => {
    console.log('Navigating to course:', courseId);
    navigate(`/course/${courseId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען...</p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Dina Face Fitness
          </h1>
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-800 text-sm font-medium"
          >
            התנתקות
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            שלום, {user?.user_metadata?.full_name || 'משתמשת יקרה'} 👋
          </h2>
          <p className="text-gray-600">ברוכה הבאה לאזור האישי שלך</p>
        </div>

        {/* Courses Grid */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">הקורסים שלי</h3>

          {courses.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="text-6xl mb-4">📚</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">אין לך קורסים עדיין</h4>
              <p className="text-gray-600 mb-6">לאחר רכישת קורס, הוא יופיע כאן</p>
              <a
                href="/#/bokal-massage"
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
              >
                לרכישת קורס
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
                  {/* Course Image Placeholder */}
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 h-48 flex items-center justify-center">
                    <div className="text-white text-6xl">🎬</div>
                  </div>

                  {/* Course Info */}
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h4>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {course.description || 'קורס מקיף ומעשיר'}
                    </p>

                    <button
                      onClick={() => handleWatchCourse(course.id)}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
                    >
                      צפייה בקורס ▶
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
