import { supabase } from './supabase';

export interface VideoUploadResult {
    url: string | null;
    error: string | null;
}

// Upload video blob to Supabase Storage
export const uploadVideoToSupabase = async (
    videoBlob: Blob,
    sessionId: string,
    questionIndex: number
): Promise<VideoUploadResult> => {
    try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey || supabaseUrl === '' || supabaseKey === '') {
            console.warn('Supabase not configured - video will not be uploaded');
            return { url: null, error: 'Supabase not configured' };
        }

        const fileName = `${sessionId}_q${questionIndex}_${Date.now()}.webm`;
        const filePath = `interview-videos/${fileName}`;

        const { error } = await supabase.storage
            .from('interview-videos')
            .upload(filePath, videoBlob, {
                contentType: 'video/webm',
                upsert: false
            });

        if (error) {
            console.error('Error uploading video:', error);
            return { url: null, error: error.message };
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
            .from('interview-videos')
            .getPublicUrl(filePath);

        return { url: publicUrl, error: null };
    } catch (error) {
        console.error('Error in video upload:', error);
        return { url: null, error: String(error) };
    }
};

// Check if Supabase is configured
export const isSupabaseConfigured = (): boolean => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    return !!(supabaseUrl && supabaseKey && supabaseUrl !== '' && supabaseKey !== '');
};
