'use server';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
import {supabaseServer} from '@/lib/supabase/server';

async function userAndClient() {
  const sb=supabaseServer();
  const {data:{user}}=await sb.auth.getUser();
  if(!user) redirect('/login');
  return {sb,user};
}
function done(){revalidatePath('/intellmen');}

export async function createPartnership(form:FormData) {
  const {sb,user}=await userAndClient();
  const {error}=await sb.from('intellmen_partnerships').insert({member_a:user.id});
  if(error) redirect('/intellmen?error=partnership');
  done(); redirect('/intellmen?created=1');
}
export async function joinPartnership(form:FormData) {
  const {sb}=await userAndClient();
  const code=String(form.get('invite_code')||'').trim();
  const {error}=await sb.rpc('intellmen_accept_invite',{p_invite_code:code});
  if(error) redirect('/intellmen?error=invite');
  done(); redirect('/intellmen?joined=1');
}
export async function createPurpose(form:FormData) {
  const {sb,user}=await userAndClient();
  const partnership_id=String(form.get('partnership_id')||'');
  const title=String(form.get('title')||'').trim();
  const description=String(form.get('description')||'').trim();
  const duration_weeks=53;
  const {data,error}=await sb.from('intellmen_purposes').insert({
    partnership_id,title,description,duration_weeks,created_by:user.id,starts_on:new Date().toISOString().slice(0,10)
  }).select('id').single();
  if(error||!data) redirect('/intellmen?error=purpose');
  await sb.rpc('intellmen_accept_purpose',{p_purpose_id:data.id});
  done(); redirect('/intellmen?purpose=created');
}
export async function acceptPurpose(form:FormData) {
  const {sb}=await userAndClient();
  const id=String(form.get('purpose_id')||'');
  const {error}=await sb.rpc('intellmen_accept_purpose',{p_purpose_id:id});
  if(error) redirect('/intellmen?error=accept');
  done(); redirect('/intellmen?accepted=1');
}
export async function checkIn(form:FormData) {
  const {sb,user}=await userAndClient();
  const purpose_id=String(form.get('purpose_id')||'');
  const note=String(form.get('note')||'').trim();
  const {error}=await sb.from('intellmen_checkins').upsert({purpose_id,user_id:user.id,checkin_date:new Date().toISOString().slice(0,10),note},{onConflict:'purpose_id,user_id,checkin_date'});
  if(error) redirect('/intellmen?error=checkin');
  done(); redirect('/intellmen?checkin=1');
}
export async function saveReminder(form:FormData) {
  const {sb,user}=await userAndClient();
  const partnership_id=String(form.get('partnership_id')||'');
  const reminder_time=String(form.get('reminder_time')||'');
  const timezone=String(form.get('timezone')||'Africa/Johannesburg');
  const {error}=await sb.from('intellmen_reminders').upsert({user_id:user.id,partnership_id,reminder_time,timezone,enabled:true},{onConflict:'user_id,partnership_id,reminder_time'});
  if(error) redirect('/intellmen?error=reminder');
  done(); redirect('/intellmen?reminder=1');
}

export async function weeklyCheckIn(form:FormData) {
  const {sb,user}=await userAndClient();
  const purpose_id=String(form.get('purpose_id')||'');
  const week_number=Number(form.get('week_number')||0);
  const reflection=String(form.get('reflection')||'').trim();
  const {error}=await sb.from('intellmen_weekly_checkins').insert({purpose_id,user_id:user.id,week_number,reflection});
  if(error) redirect('/intellmen?error=weekly');
  done(); redirect('/intellmen?weekly=1');
}
