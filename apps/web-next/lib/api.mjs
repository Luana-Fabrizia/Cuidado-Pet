export async function api(path,{method='GET',body,signal}={}){
  const response=await fetch('/api'+path,{method,credentials:'same-origin',cache:'no-store',signal,headers:{...(body!==undefined?{'Content-Type':'application/json','X-Requested-With':'CuidadoPet'}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});
  let data=null;try{data=response.status===204?null:await response.json()}catch{throw new Error('Não foi possível interpretar a resposta do servidor.')}
  if(!response.ok){const error=new Error(data?.error?.message||'Não foi possível concluir a operação.');error.status=response.status;throw error}return data;
}
export const money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n/100);
export const dates=s=>new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'}).format(new Date(s));
export const dateOnly=(offset=0)=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+offset*86400000));
