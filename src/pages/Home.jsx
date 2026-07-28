import Hero from "../components/Hero";
function Home()
{
    return(
        <>
         <Hero />
        <section className="home-content">
        <h1>Welcome to the KFR Restuarant</h1>
       
        <p>

            Delicious Food  | Fresh Ingredients  |  Great Service
        </p>
        <button>Order Now</button>
        </section>
</>
    );
}
export default Home;