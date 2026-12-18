import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Compass, MessageCircle, Search, ShieldCheck, Sparkles, UsersRound, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import CtaBand from '../components/common/CtaBand';
import { fleet } from '../components/home/Fleet';

const categories = ['All vehicles', 'Sedans & SUVs', 'Group travel'] as const;
type Category = typeof categories[number];

function categoryFor(title: string): Exclude<Category, 'All vehicles'> {
  return title === 'Swift' || title === 'Sedans' || title === 'Ertiga' || title === 'Innova' || title === 'SUVs' ? 'Sedans & SUVs' : 'Group travel';
}

export default function FleetPage() {
  const [category, setCategory] = useState<Category>('All vehicles');
  const [query, setQuery] = useState('');
    usePageMeta('Our Fleet | KD Tours & Travels, Kutch', 'Explore sedans, SUVs, Tempo Traveller, Force Urbania and mini bus options for comfortable travel in Kutch and Gujarat. Enquire about the right vehicle for your group.');
  const visibleFleet = useMemo(() => {
    const term = query.trim().toLowerCase();
    return fleet.filter((vehicle) => {
      const categoryMatch = category === 'All vehicles' || categoryFor(vehicle.title) === category;
      const textMatch = !term || [vehicle.title, vehicle.service, ...vehicle.points].join(' ').toLowerCase().includes(term);
      return categoryMatch && textMatch;
    });
  }, [category, query]);

  return (
    <main id="main" className="fleet-page">
      <PageHero title="The right ride changes everything." lead="From easy city journeys to comfortable group road trips, explore the travel options available with KD Tours & Travels." bg="Mandvi Beach.jpg" trail={[{ label: 'Fleet' }]} />

      <section className="fleet-assurance" aria-label="Our fleet service highlights">
        <div className="container fleet-assurance-inner">
          <div><span><Compass size={19} /></span><p><strong>Choose for your journey</strong><small>Match the vehicle to your route and plans</small></p></div>
          <div><span><UsersRound size={19} /></span><p><strong>Travel together</strong><small>Options for families and larger groups</small></p></div>
          <div><span><ShieldCheck size={19} /></span><p><strong>Enquire with confidence</strong><small>Confirm availability and details with our team</small></p></div>
        </div>
      </section>

      <section className="section fleet-showcase" aria-labelledby="fleet-showcase-title">
        <div className="container">
          <header className="fleet-intro">
            <div>
              <span className="fleet-eyebrow"><Sparkles size={14} /> THE KD FLEET COLLECTION</span>
              <h2 id="fleet-showcase-title">Find your way to travel.</h2>
              <p>Every trip has different needs. Browse the options, compare what each is suited for, then send us your route and group details for a tailored recommendation.</p>
            </div>
            <div className="fleet-intro-note">
              <strong>Not sure what to choose?</strong>
              <span>We’ll help you narrow it down based on your group and journey.</span>
              <Link to="/contact">Ask our team <ArrowRight size={15} /></Link>
            </div>
          </header>

          <div className="fleet-toolbar">
            <div className="fleet-filters" role="group" aria-label="Filter fleet vehicles">
              {categories.map((item) => <button key={item} type="button" className={category === item ? 'fleet-filter active' : 'fleet-filter'} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}{item === 'All vehicles' && <span>{fleet.length}</span>}</button>)}
            </div>
            <label className="fleet-search">
              <Search size={17} />
              <span className="sr-only">Search fleet</span>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search vehicles or trip types" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}
            </label>
          </div>

          <div className="fleet-result-count" aria-live="polite"><span><b>{visibleFleet.length.toString().padStart(2, '0')}</b> vehicle options</span>{(category !== 'All vehicles' || query) && <button type="button" onClick={() => { setCategory('All vehicles'); setQuery(''); }}>Reset filters <X size={14} /></button>}</div>

          {visibleFleet.length ? <div className="fleet-premium-grid">
            {visibleFleet.map((vehicle) => {
              const index = fleet.findIndex((item) => item.title === vehicle.title);
              return <article className="fleet-premium-card" key={vehicle.title}>
                <Link className="fleet-premium-visual" to={servicePath(vehicle.service)} aria-label={`View ${vehicle.service} service details`}>
                  <span className="fleet-vehicle-number">KD FLEET <b>{String(index + 1).padStart(2, '0')}</b></span>
                  <Vehicle kind={vehicle.art} label={vehicle.title} />
                  <span className="fleet-visual-category">{categoryFor(vehicle.title)}</span>
                  <span className="fleet-visual-arrow"><ArrowUpRight size={19} /></span>
                </Link>
                <div className="fleet-premium-body">
                  <div className="fleet-card-title"><span>{categoryFor(vehicle.title)}</span><h3>{vehicle.title}</h3></div>
                  <p className="fleet-card-description">{vehicle.title === 'Swift' || vehicle.title === 'Sedans' ? 'A practical choice for local rides, point-to-point transfers and outstation travel.' : vehicle.title === 'Ertiga' ? 'A spacious family-friendly option for comfortable city rides, sightseeing and outstation journeys.' : vehicle.title === 'Innova' ? 'A roomy MPV option for family holidays, airport transfers and longer road journeys.' : vehicle.title === 'SUVs' ? 'A versatile option for family journeys, sightseeing and longer road routes.' : vehicle.title === 'Tempo Traveller' ? 'Bring friends and family together for excursions and group tours.' : vehicle.title === 'Force Urbania' ? 'A refined group-travel option for functions, events and longer journeys.' : 'A useful option for larger groups, events and organised tours.'}</p>
                  <ul className="fleet-card-points">{vehicle.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul>
                  <div className="fleet-card-actions">
                    <Link to={servicePath(vehicle.service)} className="fleet-service-link">Explore details <ArrowRight size={15} /></Link>
                    <a href={enquire(`the ${vehicle.title} vehicle option`)} {...newTab} className="fleet-enquire-link"><MessageCircle size={15} /> Enquire</a>
                  </div>
                </div>
              </article>;
            })}
          </div> : <div className="fleet-empty"><Search size={22} /><h3>No matching vehicles</h3><p>Try a different search or reset the filters to see the full fleet.</p><button className="btn" type="button" onClick={() => { setCategory('All vehicles'); setQuery(''); }}>Show all vehicles</button></div>}

          <p className="fleet-disclaimer">Vehicle photos are representative. Exact model, seating, features, availability and pricing are confirmed by our team when you enquire.</p>
        </div>
      </section>

      <section className="fleet-process-section">
        <div className="container">
          <div className="fleet-process-heading"><span className="fleet-eyebrow">A SIMPLE WAY TO GET STARTED</span><h2>Three steps to your next journey.</h2><p>We keep the process straightforward, from the first message to confirming your travel plan.</p></div>
          <div className="fleet-process-grid">
            <article><b>01</b><h3>Tell us your plan</h3><p>Share your travel date, pickup point, destination and group size.</p></article>
            <article><b>02</b><h3>Choose the right option</h3><p>We’ll help you review suitable vehicle options for your route.</p></article>
            <article><b>03</b><h3>Confirm the details</h3><p>Check availability, vehicle details and the final quote with our team.</p></article>
          </div>
        </div>
      </section>

      <CtaBand title="Need help choosing a vehicle?" text="Tell us how many people are travelling, where you’re going and when. We’ll help you find the right option." subject="choosing a vehicle" />
    </main>
  );
}
