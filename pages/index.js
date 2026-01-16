import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <ul>
          <li>
            <p>When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.</p>
          </li>
            <p>- I’m more drawn to the UI/UX side because that’s what people actually feel when they use a site. A smooth layout and clear interactions make it enjoyable and easy, while the backend is invisible unless it fails. In short, good design is what makes a site feel "Perfect" to me.</p>
          <li>
            <p>Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?</p>
          </li>
            <p>- I’m really eager to dive into React because it’s so widely used for building dynamic interfaces, and pairing it with Tailwind CSS would make styling faster and cleaner. On the backend, Node.js interests me since it’s lightweight and great for scalable apps, and Next.js feels exciting because it combines both worlds frontend and backend into one smooth framework.</p>
          <li>
            <p>What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?</p>
          </li>
            <><p>- One feature I’ve always wondered about is the real‑time chat support that pops up on modern websites. It feels seamless messages appear instantly, agents respond in real time, and sometimes even bots handle the first replies. I’ve always been curious about how the backend handles live connections and keeps everything synchronized without lag.</p></>
        </ul>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}