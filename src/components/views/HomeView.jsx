import {
  Hero, Manifesto, Services, Showcase,
  ImpactMarquee, Process, AILab, Testimonials,
  Metrics, Contact, TeamGrid, BlogGrid, CareerList,
} from '../sections';

export default function HomeView() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Services />
      <Showcase />
      <ImpactMarquee />
      <Process />
      <AILab />
      <Testimonials />
      <Metrics />
      <TeamGrid />
      <BlogGrid />
      <CareerList />
      <Contact />
    </>
  );
}
