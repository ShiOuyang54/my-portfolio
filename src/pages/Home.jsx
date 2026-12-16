import Food from '../components/Food.jsx';
import Card from '../components/Card.jsx';
import AboutMeCard from '../components/AboutMeCard.jsx';
import HobbiesCard from '../components/HobbiesCard.jsx';

function Home() {
  return (
    <>
      <Food />
      <Card />
      <AboutMeCard />
      <HobbiesCard />
    </>
  );
}

export default Home;