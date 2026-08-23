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
        <p>Hi, I'm Carl, a BSIT student at the University of the Assumption. When I'm not coding, you'll usually find me gaming,
           sometimes playing instruments, watching action movies, or just scrolling through tech YouTube for fun. I'm a big fan of OPM — always got a playlist running while I study or code. Food-wise, I'm all about a good plate of sinigang or seafood dishes with my family on weekends. In five years, I see myself working as a software developer, building products that actually make people's lives easier, and still learning new things along the way.
</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}