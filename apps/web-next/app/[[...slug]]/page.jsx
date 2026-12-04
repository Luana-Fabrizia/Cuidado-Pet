import { notFound } from 'next/navigation';
export const dynamic='force-dynamic';
export default async function Page({params}){const {slug=[]}=await params;if(slug.length>1||!['','login','register','pets','booking','review','appointments','staff'].includes(slug[0]||''))notFound();return null;}
