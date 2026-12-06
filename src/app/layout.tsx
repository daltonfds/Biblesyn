import type { Metadata,Viewport } from "next"; import "./globals.css";
export const metadata:Metadata={title:"IntelliMen",description:"Dois homens. Um propósito. Uma caminhada.",manifest:"/manifest.webmanifest",appleWebApp:{capable:true,statusBarStyle:"black-translucent",title:"IntelliMen"}};
export const viewport:Viewport={themeColor:"#0A1428",width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt"><body>{children}</body></html>}
