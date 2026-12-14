import { Coffee, Heart, Leaf, Award, Users } from "lucide-react";

function AboutPage() {
  const values = [
    {
      icon: <Leaf size={25} />,
      title: "Quality Ingredients",
      description:
        "We carefully select our coffee beans and ingredients to deliver a memorable experience in every cup.",
    },
    {
      icon: <Heart size={25} />,
      title: "Made With Passion",
      description:
        "Every drink is prepared with attention, care and a genuine love for great coffee.",
    },
    {
      icon: <Users size={25} />,
      title: "A Welcoming Space",
      description:
        "We believe a coffee shop should be a place for conversations, connections and meaningful moments.",
    },
  ];

  return (
    <main className="about-page">
      {/* About page introduction */}
      <section className="about-hero">
        <span className="eyebrow">THE STORY BEHIND EVERY CUP</span>

        <h1>
          More Than Coffee.
          <br />A Place to <span>Belong.</span>
        </h1>

        <p>
          We are here to make ordinary moments feel a little more special, one
          carefully crafted cup at a time.
        </p>
      </section>

      {/* Brand story */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000"
            alt="Cosy coffee shop interior"
          />
        </div>

        <div className="about-story-content">
          <span className="eyebrow">OUR JOURNEY</span>

          <h2>
            A Little Love.
            <br />A Lot of <span>Coffee.</span>
          </h2>

          <p>
            Coffee Haven was imagined as more than just another coffee
            destination. It represents the simple joy of taking a break, meeting
            someone special or enjoying a quiet moment with your favourite
            drink.
          </p>

          <p>
            Our philosophy is simple: choose quality ingredients, respect the
            craft of coffee-making and make every guest feel welcome.
          </p>

          <div className="about-signature">
            <Coffee size={25} />
            <span>Brewing happiness, one cup at a time.</span>
          </div>
        </div>
      </section>

      {/* Brand values */}
      <section className="values-section">
        <div className="section-heading">
          <span className="eyebrow">WHAT MAKES US DIFFERENT</span>

          <h2>
            The Things We <span>Believe In.</span>
          </h2>

          <p>
            Great coffee starts with good choices and a genuine passion for
            making people happy.
          </p>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.title}>
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Closing section */}
      <section className="about-closing">
        <div>
          <span className="eyebrow">YOUR PLACE, YOUR MOMENT</span>

          <h2>
            Come for the Coffee.
            <br />
            Stay for the <span>Feeling.</span>
          </h2>

          <p>
            Whether it's your first visit or your daily coffee ritual, there's
            always a place for you at Coffee Haven.
          </p>
        </div>

        <div className="about-closing-icon">
          <Award size={65} strokeWidth={1.2} />
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
