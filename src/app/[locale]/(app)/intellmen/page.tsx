import {Link} from '@/i18n/navigation';
import {supabaseServer} from '@/lib/supabase/server';
import {createPartnership,joinPartnership,createPurpose,acceptPurpose,checkIn,saveReminder,weeklyCheckIn} from './actions';

export default async function IntelliMenPage() {
  const sb=supabaseServer();
  const {data:{user}}=await sb.auth.getUser();
  if(!user) return <section className="px-5 pt-12"><h1 className="font-serif text-3xl font-bold">IntelliMen</h1><p className="mt-3 text-mute">Uma caminhada espiritual a dois. Entre na sua conta para continuar.</p><Link className="btn-ink mt-6 inline-flex" href="/login">Entrar</Link></section>;
  const {data: partnerships}=await sb.from('intellmen_partnerships').select('*').or(`member_a.eq.${user.id},member_b.eq.${user.id}`).order('created_at',{ascending:false});
  const ids=(partnerships||[]).map((p:any)=>p.id);
  const [{data:purposes},{data:reminders}]=ids.length?await Promise.all([
    sb.from('intellmen_purposes').select('*').in('partnership_id',ids).order('created_at',{ascending:false}),
    sb.from('intellmen_reminders').select('*').eq('user_id',user.id).in('partnership_id',ids).order('reminder_time')
  ]):[{data:[]},{data:[]}];
  const [{data:checkins},{data:weekly}]=purposes?.length?await Promise.all([
    sb.from('intellmen_checkins').select('*').in('purpose_id',purposes.map((p:any)=>p.id)).eq('checkin_date',new Date().toISOString().slice(0,10)),
    sb.from('intellmen_weekly_checkins').select('*').in('purpose_id',purposes.map((p:any)=>p.id))
  ]):[{data:[]},{data:[]}];
  const today=new Set((checkins||[]).map((c:any)=>c.purpose_id));
  const weeklyDone=new Set((weekly||[]).filter((x:any)=>x.user_id===user.id).map((x:any)=>`${x.purpose_id}:${x.week_number}`));
  return <div className="px-5 pt-10">
    <p className="label">COMUNIDADE INTELLMEN</p>
    <h1 className="mt-1 font-serif text-4xl font-bold">Caminhem juntos.</h1>
    <p className="mt-2 text-sm leading-6 text-mute">Dois homens. Um propósito espiritual. 53 semanas de compromisso, oração e prestação de contas.</p>
    <section className="mt-6 rounded-3xl bg-ink p-5 text-white">
      <h2 className="font-serif text-2xl font-bold">Comece com um parceiro</h2>
      <p className="mt-2 text-sm text-white/70">Crie uma dupla e partilhe o código de convite com outro membro da comunidade.</p>
      <form action={createPartnership} className="mt-4"><button className="btn bg-white text-ink">Criar dupla</button></form>
      <div className="my-4 border-t border-white/15" />
      <form action={joinPartnership} className="space-y-2"><label className="text-xs text-white/70" htmlFor="invite_code">Já recebeu um código?</label><div className="flex gap-2"><input id="invite_code" name="invite_code" required maxLength={12} placeholder="CÓDIGO" className="min-w-0 flex-1 rounded-xl bg-white/10 px-3 py-3 text-sm text-white placeholder:text-white/40" /><button className="rounded-xl bg-white px-4 text-sm font-semibold text-ink">Entrar</button></div></form>
    </section>
    {(!partnerships||partnerships.length===0)&&<p className="mt-6 rounded-2xl bg-mist p-4 text-sm text-mute">Ainda não tem uma dupla ativa. Crie uma ou aceite um convite para começar.</p>}
    {(partnerships||[]).map((p:any)=>{
      const partnerId=p.member_a===user.id?p.member_b:p.member_a;
      const purposeList=(purposes||[]).filter((x:any)=>x.partnership_id===p.id);
      return <section key={p.id} className="mt-5 rounded-3xl border border-line p-4">
        <div className="flex items-center justify-between"><h2 className="font-serif text-xl font-bold">A sua dupla</h2><span className="rounded-full bg-mist px-3 py-1 text-xs">{p.status==='active'?'Ativa':'Aguardando parceiro'}</span></div>
        {p.status==='pending'&&<div className="mt-3 rounded-xl bg-mist p-3"><p className="text-xs text-mute">Código de convite</p><p className="mt-1 text-xl font-bold tracking-widest">{p.invite_code}</p><p className="mt-1 text-xs text-mute">Envie este código ao seu parceiro.</p></div>}
        {p.status==='active'&&<form action={createPurpose} className="mt-4 space-y-3 rounded-2xl bg-mist p-3">
          <input type="hidden" name="partnership_id" value={p.id}/>
          <h3 className="font-semibold">Definir propósito espiritual</h3>
          <input name="title" required minLength={3} maxLength={120} placeholder="Ex.: Orar juntos todos os dias" className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm"/>
          <textarea name="description" maxLength={2000} placeholder="Descrevam o compromisso que vão assumir..." className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm"/>
          <select name="duration_days" className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm"><option value="53">53 semanas</option></select>
          <button className="btn-ink w-full">Propor propósito</button>
        </form>}
        {purposeList.map((pu:any)=><div key={pu.id} className="mt-4 border-t border-line pt-4">
          <div className="flex items-start justify-between gap-2"><h3 className="font-serif text-lg font-bold">{pu.title}</h3><span className="text-xs font-semibold text-mute">53 semanas</span></div>
          {pu.description&&<p className="mt-1 text-sm text-mute">{pu.description}</p>}
          <p className="mt-2 text-xs text-mute">{pu.status==='active'?'Propósito confirmado pelos dois':pu.status==='awaiting_acceptance'?'Aguardando confirmação dos dois':'Ciclo encerrado'}</p>
          {pu.status==='awaiting_acceptance'&&<form action={acceptPurpose} className="mt-3"><input type="hidden" name="purpose_id" value={pu.id}/><button className="btn-ink w-full">Aceitar propósito</button></form>}
          {pu.status==='active'&&(()=>{const elapsed=Math.max(0,Math.floor((Date.now()-Date.parse(pu.starts_on+'T00:00:00Z'))/604800000));const week=Math.min(53,elapsed+1);const weeklyKey=`${pu.id}:${week}`;const weekComplete=weeklyDone.has(weeklyKey);return <div className="mt-3 rounded-xl bg-mist p-3">
            <div className="mb-3 flex items-center justify-between"><span className="text-sm font-semibold">Semana {week} de 53</span><span className="text-xs text-mute">{Math.round((week/53)*100)}%</span></div>
            <div className="mb-3 h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-leaf" style={{width:`${(week/53)*100}%`}}/></div>
            <p className="text-xs text-mute">{weekComplete?'Reflexão semanal concluída':'Registe a sua reflexão desta semana'}</p>
            {!weekComplete&&<form action={weeklyCheckIn} className="mt-2 space-y-2"><input type="hidden" name="purpose_id" value={pu.id}/><input type="hidden" name="week_number" value={week}/><textarea name="reflection" maxLength={1500} placeholder="Como viveu o propósito nesta semana?" className="w-full rounded-lg border border-line bg-white p-2 text-sm"/><button className="btn-ink w-full">Concluir semana {week}</button></form>}
          </div>})()}
          {pu.status==='active'&&<div className="mt-3 rounded-xl bg-mist p-3">
            <p className="text-sm font-semibold">{today.has(pu.id)?'Check-in de hoje concluído':'Confirme o seu compromisso de hoje'}</p>
            {!today.has(pu.id)&&<form action={checkIn} className="mt-2 space-y-2"><input type="hidden" name="purpose_id" value={pu.id}/><textarea name="note" maxLength={1000} placeholder="Nota ou reflexão (opcional)" className="w-full rounded-lg border border-line bg-white p-2 text-sm"/><button className="btn-ink w-full">Concluir check-in</button></form>}
          </div>}
        </div>)}
        {p.status==='active'&&<form action={saveReminder} className="mt-4 border-t border-line pt-4"><input type="hidden" name="partnership_id" value={p.id}/><p className="mb-2 text-sm font-semibold">Meu horário de lembrete</p><div className="flex gap-2"><input type="time" name="reminder_time" required className="min-w-0 flex-1 rounded-xl border border-line px-3 py-2 text-sm"/><input type="hidden" name="timezone" value="Africa/Johannesburg"/><button className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white">Guardar</button></div>{(reminders||[]).filter((x:any)=>x.partnership_id===p.id).map((x:any)=><p key={x.id} className="mt-2 text-xs text-mute">Lembrete: {x.reminder_time.slice(0,5)} · {x.timezone}</p>)}</form>}
      </section>
    })}
    <p className="mt-6 text-center text-xs leading-5 text-mute">Os lembretes são guardados no seu perfil. As notificações push serão ativadas quando o serviço de envio estiver configurado.</p>
  </div>;
}
