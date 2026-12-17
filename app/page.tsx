import { connection } from 'next/server';
import { getAnnouncement } from '@/lib/site-backend';

export default async function Home() {
  await connection();
  const bulletin = await getAnnouncement();

  return <main className="bulletin">
    <header>
      <strong>sportintel</strong>
      <nav aria-label="Account"><a href="/account">Account</a><a href="/admin">Administration</a></nav>
    </header>
    <section>
      <h1>Sports bulletin</h1>
      {bulletin ? <article>
        <time dateTime={bulletin.updatedAt.toISOString()}>{bulletin.updatedAt.toISOString().slice(0, 10)}</time>
        <h2>{bulletin.title}</h2>
        <p>{bulletin.body}</p>
      </article> : <p>No updates have been published.</p>}
    </section>
  </main>;
}
