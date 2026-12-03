import ClosingCta from './ClosingCta';
import Commodities from './Commodities';
import Details from './Details';
import Hero from './Hero';
import Newsletter from './Newsletter';
import Overview from './Overview';
import Principles from './Principles';
import Steps from './Steps';
import Testimonials from './Testimonials';

type HomePageProps = {
  start: () => void;
  hasAccount: boolean;
  go: (page: 'history' | 'login') => void;
};

export default function HomePage({ start, hasAccount, go }: HomePageProps) {
  return <main className="relative [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-4">
    <Hero start={start} hasAccount={hasAccount} go={go} />
    <div className="relative z-10 bg-[#f8f8f1]">
      <Overview />
      <Steps />
      <Commodities />
      <Principles />
      <Details />
      <Testimonials />
      <ClosingCta start={start} hasAccount={hasAccount} go={go} />
      <Newsletter />
    </div>
  </main>;
}
