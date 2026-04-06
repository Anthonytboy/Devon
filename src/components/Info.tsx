import Oil from '../assets/Oil1.jpg'
import oil1 from '../assets/Oil1.jpg'
import Oil2 from '../assets/oil.jpg'
import Oil3 from '../assets/oil3.jpg'
import Oil4 from '../assets/oil4.jpg'
import Intro from './PayIntro'


const Info = () => {
  return (
    <>
    <section className=" mx-auto bg-yellow-400 p-3 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8 items-center justify-center">
      <div className='bg-gray-100 p-2 rounded-lg shadow-md mx-auto'>
        <img src={Oil} alt="Oil Product" />
        <p className="text-sm font-medium text-center">
          Info about the product
        </p>
      </div>

      <div className='bg-gray-100 p-2 rounded-lg shadow-md mx-auto'>
        <img src={Oil2} alt="Oil Product" />
        <p className="text-sm font-medium text-center">
          Info about the product
        </p>
      </div>

      <div className='bg-gray-100 p-2 rounded-lg shadow-md mx-auto'>
        <img src={Oil3} alt="Oil Product" />
        <p className="text-sm font-medium text-center">
          Info about the product
        </p>
      </div>

      </section>

     <Intro />

      <section className="mx-auto bg-yellow-400 p-8 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8 items-center justify-center">

      <div className='bg-gray-100 p-2 rounded-lg shadow-md mx-auto'>
        <img src={Oil4} alt="Oil Product" />
        <p className="text-sm font-medium text-center">
          Info about the product
        </p>
      </div>

      <div className='bg-gray-100 p-2 rounded-lg shadow-md mx-auto'>
        <img src={oil1} alt='devon images'/>
        <p  className="text-sm font-medium text-center">Info about product</p>
      </div>
    </section>

    </>
  );
}

export default Info