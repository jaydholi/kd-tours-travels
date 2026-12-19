import { enquire, newTab } from '../../data/site';
import Parallax from '../common/Parallax';
import Photo from '../common/Photo';

const rann = { src: '/WHITE-RANN.png', credit: '' };

export default function RannUtsav() {
  return (
    <section className="rann" id="rann-utsav" aria-labelledby="rann-title">
      <Parallax><Photo src={rann.src} alt="" /></Parallax>
      <div className="container rann-content">
        <h2 id="rann-title">Rann Utsav on the White Rann</h2>
        <p>White salt underfoot, a warm sunset and the culture of Kutch around you. Ask us about Rann Utsav booking and the journey there and back.</p>
        <a className="btn" href={enquire('Rann Utsav')} {...newTab}>Enquire About Rann Utsav</a>
      </div>
      {rann.credit && <a className="credit" href={rann.credit} {...newTab}>Photo: Wikimedia Commons</a> }
    </section>
  );
}
