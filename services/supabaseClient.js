
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lgbwtgiudyncodvbslgv.supabase.co';
const supabaseKey = 'sb_publishable_qjinYZf7ZQp2JaGQHWRTww_4optsfFv';

export const supabase = createClient(supabaseUrl, supabaseKey);
