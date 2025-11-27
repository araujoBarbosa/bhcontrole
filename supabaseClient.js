const SUPABASE_URL = "https://SUA-URL.supabase.co"; // trocar depois
const SUPABASE_ANON_KEY = "SUA-CHAVE-ANON"; // trocar depois

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

window.supabaseClient = supabase;
