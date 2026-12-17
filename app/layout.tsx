import type { Metadata } from 'next';
import './style.css';

export const metadata: Metadata = {
  title: 'sportintel',
  icons: { icon: '/sportintel.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
        <div data-domain-logo={true} style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="sportintel.pro home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/sportintel.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />sportintel.pro</a></div>
        {children}<aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        {children}  <span><strong>Mock phone</strong> 12345678</span>
        {children}  <span><strong>Admin sign-in email</strong> admin@sportintel.pro</span>
        {children}</aside>
        {children}</body></html>;
}
