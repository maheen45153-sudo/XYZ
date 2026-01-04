import Image from 'next/image';

const Hero = () => {
  return (
    <section style={styles.container}>
      <div style={styles.textContainer}>
        <h1 style={styles.heading}>
          Hi, I am John, <br />
          <span style={styles.subheading}>Creative Technologist</span>
        </h1>
        <p style={styles.description}>
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
          Velit officia consequat duis enim velit mollit. Exercitation veniam
          consequat sunt nostrud amet.
        </p>
        <button style={styles.button}>Download Resume</button>
      </div>
      <div style={styles.imageContainer}>
        <Image
          src="/figmapic.jpeg" // Replace with the actual image file in your `public` folder
          alt="figmapic.jpeg"
          width={200}
          height={200}
          style={{
            objectFit: 'cover',
            borderRadius: '50%',
          }}
        />
      </div>
    </section>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
  },
  textContainer: {
    maxWidth: '60%',
  },
  heading: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#333',
  },
  subheading: {
    color: '#555',
  },
  description: {
    marginTop: '1rem',
    fontSize: '1rem',
    color: '#666',
  },
  button: {
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#ff6b6b',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  imageContainer: {
    borderRadius: '50%',
    overflow: 'hidden',
    width: '200px',
    height: '200px',
  },
};

export default Hero;
