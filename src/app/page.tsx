import Link from 'next/link';

import Hero from './herosection/hero';
const Navbar = () => {
  return (
    <div>
    <nav className=" display: 'flex', justifyContent: 'flex-end', padding: '1rem', bg-#f9f9f9">
      <Link href="/works" style={{ margin: '0 1rem', textDecoration: 'none', color: 'black' }}>
        Works
      </Link>
      <Link href="/blog" style={{ margin: '0 1rem', textDecoration: 'none', color: 'black' }}>
        Blog
      </Link>
      <Link href="/contact" style={{ margin: '0 1rem', textDecoration: 'none', color: 'black' }}>
        Contact
      </Link>
    </nav>
    <Hero />
    </div>
  );
};

export default Navbar;
