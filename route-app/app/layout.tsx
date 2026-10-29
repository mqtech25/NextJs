 
import Link from "next/link";
import "./globals.css";

 
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <nav>
    <ul>
      <li>
      <Link href={"/"}>Home</Link>
      </li>
        <li>
              <Link href={"/about"}>About</Link>

      </li>
    </ul>
  </nav>
        {children}</body>
    </html>
  );
}
