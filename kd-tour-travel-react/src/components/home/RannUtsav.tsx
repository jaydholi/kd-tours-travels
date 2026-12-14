import { enquire, newTab, photo } from '../../data/site';
import Photo from '../common/Photo';

const rann = photo('White salt desert at Rann of Kutch.jpg', 2000);

export default function RannUtsavSection() {
  return (
    <section className="rann" id="rann-utsav" aria-labelledby="rann-title">
      <Photo src={rann.src} alt="The White Rann of Kutch, the setting of Rann Utsav" />
      <div className="container rann-content">
        <h2 id="rann-title">Rann Utsav on the White Rann</h2>
        <p>
          White salt underfoot, a warm sunset and the culture of Kutch around you. Ask us about Rann Utsav booking and the
          journey there and back.
        </p>
        <a className="btn btn-orange" href={enquire('Rann Utsav')} {...newTab}>Enquire About Rann Utsav</a>
      </div>
      <a className="credit rann-credit" href={rann.credit} {...newTab}>Photo: Wikimedia Commons</a>
    </section>
  );
}
