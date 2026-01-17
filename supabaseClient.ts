
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://kmntyrqmkommmlrkazzr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_-SV_-Dlu792yLa2eco3_rw_EA9E_CxE';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
