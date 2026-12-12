const sb=CONFIG.url&&window.supabase?supabase.createClient(CONFIG.url,CONFIG.key):null;
const ok=async q=>{if(!sb)throw new Error('Supabase not configured');const {data,error}=await q();if(error)throw error;return data};
const api={on:!!sb,
site:async()=>sb?(await ok(()=>sb.from('site').select('data').maybeSingle()))?.data:null,
save:d=>ok(()=>sb.from('site').upsert({id:1,data:d})),
add:r=>ok(()=>sb.from('requests').insert(r)),
list:()=>ok(()=>sb.from('requests').select('*').order('date')),
confirm:id=>ok(()=>sb.from('requests').update({ok:true}).eq('id',id)),
remove:id=>ok(()=>sb.from('requests').delete().eq('id',id)),
login:(email,password)=>ok(()=>sb.auth.signInWithPassword({email,password})),
logout:()=>sb.auth.signOut(),
isAdmin:async()=>!!sb&&!!(await sb.auth.getSession()).data.session&&!!(await ok(()=>sb.rpc('is_admin'))),
upload:async f=>{const n=Date.now()+'-'+f.name.replace(/[^\w.]/g,'');await ok(()=>sb.storage.from('gallery').upload(n,f));return sb.storage.from('gallery').getPublicUrl(n).data.publicUrl}};
