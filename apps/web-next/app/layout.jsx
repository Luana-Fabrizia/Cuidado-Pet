import './globals.css';
import CareApp from '../components/CareApp.jsx';
export const metadata={title:'Cuidado Pet',description:'Agende e acompanhe cada cuidado com seu pet.'};
export default function RootLayout({children}){return <html lang="pt-BR"><body><CareApp>{children}</CareApp></body></html>}
