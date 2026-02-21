import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="page">
    <header class="hero" id="home">
      <nav class="nav">
        <div class="logo">Soirée Airlines</div>
        <ul class="nav__links">
          <li><a href="#home">Home</a></li>
          <li><a href="#destinations">Destinations</a></li>
          <li><a href="#deals">Deals</a></li>
          <li><a href="#footer">Contact</a></li>
        </ul>
        <a class="btn btn--ghost" href="#cta">View deals</a>
      </nav>

      <div class="hero__content">
        <p class="eyebrow">Premium comfort, low fares</p>
        <h1>Soar for less</h1>
        <p class="lede">50% off regular seat prices on every route. Board with ease, settle into soft lighting, and arrive refreshed.</p>
        <div class="hero__actions">
          <a class="btn" href="#cta">Book a flight</a>
          <a class="link" href="#destinations">Explore destinations</a>
        </div>
        <div class="hero__meta">
          <div class="meta-item">
            <span class="meta-label">Destinations</span>
            <span class="meta-value">40+</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">On-time flights</span>
            <span class="meta-value">93%</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Cabin comfort</span>
            <span class="meta-value">4.7/5</span>
          </div>
        </div>
      </div>
    </header>

    <main>
      <section class="section features" id="deals">
        <div class="section__header">
          <p class="eyebrow">Included with every fare</p>
          <br/>
          <h2>Includes flights to all destinations</h2>
        </div>
        <div class="features__grid">
          <div class="features__text">
            <p>Chase golden hours and late-night city lights without hidden fees. Soirée Airlines keeps things simple so you can pick a destination and go.</p>
          </div>
          <div class="feature-card">
            <h3>Why fly Soirée</h3>
            <ul>
              <li>Wide choice of destinations</li>
              <li>Flexible booking options</li>
              <li>Comfortable seating</li>
              <li>Affordable pricing</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section destinations" id="destinations">
        <div class="section__header">
          <p class="eyebrow">Top picks</p>
          <h2>Top Destinations</h2>
        </div>
        <div class="destination-grid">
          <article class="destination-card">
            <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80" alt="Paris skyline" />
            <div class="card__body">
              <h3>Paris</h3>
              <p>Evenings along the Seine with café lights and skyline views.</p>
            </div>
          </article>
          <article class="destination-card">
            <img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=900&q=80" alt="Rome architecture" />
            <div class="card__body">
              <h3>Rome</h3>
              <p>History, piazzas, and open-air dinners under warm skies.</p>
            </div>
          </article>
          <article class="destination-card">
            <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" alt="London city" />
            <div class="card__body">
              <h3>London</h3>
              <p>Iconic landmarks, theater nights, and riverside strolls.</p>
            </div>
          </article>
        </div>
        <div class="center">
          <a class="btn btn--small" href="#cta">View all destinations</a>
        </div>
      </section>

      <section class="section callout" id="cta">
        <div class="callout__image">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" alt="Tropical coastline" />
        </div>
        <div class="callout__content">
          <p class="eyebrow eyebrow--light">Limited offer</p>
          <h3>Don't miss out on future flight deals</h3>
          <p>Subscribe for early access to seasonal getaways, flash sales, and tailored travel inspiration.</p>
          <a class="btn btn--light" href="#footer">Subscribe now</a>
        </div>
      </section>

      <section class="section testimonials" id="reviews">
        <div class="section__header">
          <p class="eyebrow">Guest voices</p>
          <h2>Straight from our passengers</h2>
        </div>
        <div class="testimonial-grid">
          <article class="testimonial-card">
            <div class="quote-mark">“</div>
            <p>Cabins felt calm and modern. Landed early and the crew was genuinely kind.</p>
            <div class="person">
              <img src="https://i.pravatar.cc/64?img=12" alt="Passenger portrait" />
              <div>
                <strong>Jamie Lin</strong>
                <span>Frequent flyer</span>
              </div>
            </div>
          </article>
          <article class="testimonial-card">
            <div class="quote-mark">“</div>
            <p>Booked last minute and still scored a great seat. Smooth from check-in to landing.</p>
            <div class="person">
              <img src="https://i.pravatar.cc/64?img=22" alt="Passenger portrait" />
              <div>
                <strong>Alex Morgan</strong>
                <span>Weekend traveler</span>
              </div>
            </div>
          </article>
          <article class="testimonial-card">
            <div class="quote-mark">“</div>
            <p>Love the evening flights—soft lighting, comfy seats, and space to breathe.</p>
            <div class="person">
              <img src="https://i.pravatar.cc/64?img=36" alt="Passenger portrait" />
              <div>
                <strong>Priya Patel</strong>
                <span>Business class</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="image-break" aria-label="Soirée Airlines spirit">
        <div class="image-break__overlay">
          <p>Soirée Airlines — constantly soaring high</p>
        </div>
      </section>
    </main>

    <footer class="footer" id="footer">
      <div class="footer__brand">Soirée Airlines</div>
      <div class="footer__grid">
        <div>
          <h4>Explore</h4>
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#deals">Deals</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="#">Help center</a>
          <a href="#">Travel alerts</a>
          <a href="#">Accessibility</a>
        </div>
        <div>
          <h4>Follow</h4>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">YouTube</a>
        </div>
      </div>
      <p class="footer__note">© ${new Date().getFullYear()} Soirée Airlines. All rights reserved.</p>
    </footer>
  </div>
`
