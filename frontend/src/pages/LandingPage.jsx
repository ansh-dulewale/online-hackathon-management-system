
import hackathons from '../data/hackathons/data';
import Carousal from '../Components/Carousal';

function LandingPage() {
    return (
        <div>
            <div className="">
                <Carousal/>
            </div>

            <div>
                {hackathons.map(hackathon => (
                    <div key={hackathon.id} className="flex flex-col items-center">
                        <img src={hackathon.url} alt={hackathon.title} className='w-50 h-50' />
                        <p>{hackathon.title}</p>
                    </div>
                ))}
            </div>

            <div>
                <p className='flex justify-center m-10'>Upcoming Hackathons</p>
                {/* <div className="flex justify-around mb-10">
                    <div className="flex flex-col items-center">
                        <img src={Banner1} alt="Banner1" className='w-50 h-50' />
                        <p>Hackathon1</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <img src={Banner2} alt="Banner2" className='w-50 h-50' />
                        <p>Hackathon2</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <img src={Banner3} alt="Banner3" className='w-50 h-50' />
                        <p>Hackathon3</p>
                    </div>
                </div> */}
            </div>
        </div>
    )
}

export default LandingPage
