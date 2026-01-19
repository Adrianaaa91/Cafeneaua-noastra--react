export default function About() {
  return (
    <section className='despre-noi'>
      <h2>Povestea Noastră</h2>
      <p>
        Cafeneaua Noastră a fost înființată în 2020 cu dorința de a oferi clienților noștri cea mai bună experiență a
        cafelei.
      </p>
      <p>Echipa noastră este formată din barista pasionați care se dedică artei cafelei în fiecare zi.</p>

      <div className='echipa'>
        <h3>Echipa Noastră</h3>
        <div className='membru'>
          <img src='/images/barista.jpg' alt='Barista' loading='lazy' />
          <h4>Alexandru Popescu</h4>
          <p>Master Barista</p>
        </div>
        <div className='membru'>
          <img src='/images/manager.jpg' alt='Manager' loading='lazy' />
          <h4>Maria Ionescu</h4>
          <p>Manager</p>
        </div>
      </div>
    </section>
  )
}
