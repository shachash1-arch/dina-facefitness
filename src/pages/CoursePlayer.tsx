import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

// Supabase Client
const supabase = createClient(
  'https://ebuttkaamdjiyhfuzlku.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVidXR0a2FhbWRqaXloZnV6bGt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDY0MDcsImV4cCI6MjA4NjMyMjQwN30.mFA4WbNn_13haicfV8URNe5W7nU6zs8Fp8ru6oR6edU'
);

interface Course {
  id: string;
  title: string;
  description: string;
  bunny_library_id: string;
  bunny_video_guid: string;
}

export default function CoursePlayer() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState<Course | null>(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  useEffect(() => {
    checkAccess();
  }, [courseId]);

  const checkAccess = async () => {
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user) {
        navigate('/login');
        return;
      }

      console.log('User ID:', user.id);

      // Get course details
      const { data: courseData, error: courseError } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single();

      if (courseError || !courseData) {
        console.error('Course not found:', courseError);
        navigate('/dashboard');
        return;
      }

      console.log('Course found:', courseData);
      setCourse(courseData);

      // Check if user purchased this course
      const { data: purchase, error: purchaseError } = await supabase
        .from('purchases')
        .select('*')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .single();

      console.log('Purchase check:', { purchase, purchaseError });

      if (purchaseError || !purchase) {
        console.error('No access:', purchaseError);
        setHasAccess(false);
        setLoading(false);
        return;
      }

      console.log('Access granted!');
      setHasAccess(true);

      // Fetch signed URL from API
      console.log('Fetching signed URL...');
      const response = await fetch(`https://dina-api.vercel.app/api/get-video-url?videoId=${courseData.bunny_video_guid}`);
      const data = await response.json();
      console.log('Signed URL:', data.videoUrl);
      setVideoUrl(data.videoUrl);

    } catch (error) {
      console.error('Error:', error);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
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

  if (!hasAccess) {
    return (
      <div dir="rtl" className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">אין לך גישה לקורס זה</h2>
          <p className="text-gray-600 mb-6">כדי לצפות בקורס, עליך לרכוש אותו תחילה.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
          >
            חזרה לדף הבית
          </button>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-gray-600 hover:text-gray-800 text-sm font-medium flex items-center gap-2"
          >
            ← חזרה לקורסים שלי
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {course?.title}
          </h1>
        </div>
      </header>

      {/* Video Player */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Video */}
          <div className="relative" style={{ paddingTop: '56.25%' }}>
            <iframe
              src={videoUrl}
              loading="lazy"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none'
              }}
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
              allowFullScreen
            ></iframe>
          </div>

          {/* Course Info */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{course?.title}</h2>
            <p className="text-gray-600 leading-relaxed">
              {course?.description || 'קורס מקיף המלמד טכניקות מתקדמות לשיפור מראה הפנים באופן טבעי.'}
            </p>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-purple-50 border border-purple-200 rounded-xl p-6">
          <h3 className="font-semibold text-purple-900 mb-2">💡 טיפים לצפייה מיטבית:</h3>
          <ul className="text-purple-800 text-sm space-y-2">
            <li>• מומלץ לצפות בסרטון במסך מלא לחוויה טובה יותר</li>
            <li>• ניתן לעצור ולהפעיל מחדש בכל שלב</li>
            <li>• הסרטון זמין לצפייה בכל זמן שתרצי</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
