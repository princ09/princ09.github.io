import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout, Hero, About, Jobs, Featured, Projects, Contact } from '@components';

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <StyledMainContainer className="fillHeight">
      <Hero />
      <About />
      <Jobs />
      <Featured />
      <Projects />
      <section id="qualifications">
        <h2 className="numbered-heading">Skills &amp; qualifications</h2>
        <h3>Technical skills</h3>
        <p>Java, Python, JavaScript, Go. Angular, Ionic, React. Flask, FastAPI, Flask-SocketIO, Node, Express, Spring Boot, Fiber. MySQL, Postgres, Elasticsearch, MongoDB. Power Apps, Power Automate. Machine Learning, Computer Vision, NLP.</p>
        <h3>Education</h3>
        <p>B.E (Information Technology), Xavier Institute of Engineering, University of Mumbai. CGPA 7.13.</p>
        <p>HSC, T.P Bhatia College, Maharashtra Board. 62.7%.</p>
        <p>SSC, Shri Raghubir Madhyamik Vidyalaya, Maharashtra Board. 87.09%.</p>
        <h3>Certifications</h3>
        <p>Machine Learning, Stanford Online. Credential T53X2QWTKHCE.</p>
        <p>Neural Networks and Deep Learning, DeepLearning.AI. Credential C6PM9VUX62JS.</p>
        <p>Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization, DeepLearning.AI. Credential PATSKCB7RBLW.</p>
      </section>
      <Contact />
    </StyledMainContainer>
  </Layout>
);

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default IndexPage;
