import React from 'react'

const intro = () => {
  return (
    <section className=" mx-auto p-3 bg-[#f4eda3]">
      <h1 className="text-center mx-auto uppercase text-3xl font-bold">
        Delivery Possibility
      </h1>
      <p className="text-center mx-auto text-lg font-medium">
        Distributorship Registration / Purchase Permit Order{' '}
        <span className="font-bold">P.P.O</span> From Devon Kings Oil LTD & Local Government Approval.
      </p>
      <div className="p-5 rounded-lg shadow-md mx-auto ">
        <h2 className="font-bold text-center">
          {' '}
          NOTE THAT HERE WE HAVE FOUR CATEGORIES OF REGISTRATION
        </h2>
        <ul className="list-disc text-left mx-auto text-md font-medium  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 my-12 items-center justify-center align-center">
          <li>
            Partnership / Sole distributorship registration{' '}
            <span className="font-bold">
              (PERMANENT DISTRIBUTOR AND PARTNERSHIP)
            </span>
            This registration process requires a registration cost of{' '}
            <span className="font-bold">100 million naira</span>
          </li>
          <li>
            Major Purchase Registration{' '}
            <span className="font-bold"> (FULL ACCESS TO PURCHASE ) </span>{' '}
            <span className="font-bold">₦580,780 Only.</span>
          </li>
          <li>
            {' '}
            Retailer Registration{' '}
            <span className="font-bold"> (VALID FOR 2 YEARS) </span>{' '}
            <span className="font-bold">₦95,500 Only.</span>
          </li>
          <li>
            End User Registration{' '}
            <span className="font-bold">(ONE TIME PURCHASE)</span>{' '}
            <span className="font-bold">₦56,500 Only.</span>
          </li>
          <li>
            {' '}
            Service Registration{' '}
            <span className="font-bold">
              ( Raw Material Supply, Logistic Trucks, Raw materials Processing
              Etc.)
            </span>{' '}
            <span className="font-bold">₦85,500 Only.</span>{' '}
          </li>
        </ul>


        <div className='hidden space-y-6 p-3 rounded-md border-2 border-yellow-300  mx-auto bg-[#FEFCE8]'>
  <p className="text-left mx-auto text-md font-medium ">
          <span className='font-bold'>Note</span>  Your registration fee must be remitted before proceeding with the enrollment and filling of this form. Also, this payment for registration fee is not an extra cost this registration fee will be deducted from the total cost of purchase of order.
        </p>

        <p className='text-right font-medium text-md text-center '>KINDLY PROCEED WITH ALL PAYMENT TO COMPANY PROCUREMENT ACCOUNT FOR PAYMENT DETAILS BELLOW!</p>

        <p className='font-bold text-md text-center'>Departmental head account for Payment.
<br/>  Account Number: 5510019429
<br /> Account Name: DEVON FOODS NIGERIA
<br /> Bank : Kolomoni MFB</p>

    <p className='text-md text-left font-medium'>Account Signatory : Devon Kings Oil Limited</p>
    <p className='text-md text-right font-medium'>Once you are done with payment ensure you send payment receipt for confirmation of your payment.</p>

        </div>

      
      </div>
    </section>
  );
}

export default intro