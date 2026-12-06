import {createClient as supaCreate} from "@supabase/supabase-js";import type {Database} from "@/lib/database.types";
export function createAdminClient(){const key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!key)throw new Error("SUPABASE_SERVICE_ROLE_KEY em falta");return supaCreate<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!,key,{auth:{autoRefreshToken:false,persistSession:false}})}
