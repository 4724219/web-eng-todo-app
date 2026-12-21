import Link from "next/link";
export default function HomePage() { 
  return ( 
    <main> 
      <h1>Web Engineering TODO</h1> 
      <p>Next.jsでTODOアプリを少しずつ作る。</p> 
      <p>
        <Link href="/todos">TODO一覧へ</Link>
      </p> 
    </main> 
  ); 
}


