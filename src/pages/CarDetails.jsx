import React, { useRef, useState } from 'react'
import cardata from '../Cars.json';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useParams } from 'react-router-dom';

const CarDetails = () => {

  const { id } = useParams();
  const car = cardata.find((c) => c.id === id);
  const [openIndex, setOpenIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const rentalCondition = [
    {
      title: 'Contract and Annexes',
      description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione cumque amet et,
       iste ipsam recusandae. Placeat accusamus quis reprehenderit? 
       Perferendis dolorum qui ad quod nostrum dolor sapiente quia iure quos!`
    },
    {
      title: 'Driving License and Age',
      description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione cumque amet et,
       iste ipsam recusandae. Placeat accusamus quis reprehenderit? 
       Perferendis dolorum qui ad quod nostrum dolor sapiente quia iure quos!`
    },
    {
      title: 'Prices',
      description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione cumque amet et,
       iste ipsam recusandae. Placeat accusamus quis reprehenderit? 
       Perferendis dolorum qui ad quod nostrum dolor sapiente quia iure quos!`
    },
    {
      title: 'Traffic Fines',
      description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione cumque amet et,
       iste ipsam recusandae. Placeat accusamus quis reprehenderit? 
       Perferendis dolorum qui ad quod nostrum dolor sapiente quia iure quos!`
    }
  ];

  if (!car) return <div className='text-white text-center mt-20'>Car Not Found</div>

  const [pickUpDate, setPickUpDate] = useState(null);
  const [dropOffDate, setDropOffDate] = useState(null);
  const datePickerRef = useRef(null);

  const openCalendar = () => {
    if (datePickerRef.current) {
      datePickerRef.current.setFocus();
    }
  };

  const [returnDate, setReturnDate] = useState(null);
  const returnPickerRef = useRef(null);

  const openReturnCalendar = () => {
    if (returnPickerRef.current) {
      returnPickerRef.current.setFocus();
    }
  };

  return (
    <>
      <div className='bg-[#121212] text-white font-sans'>
        <div className='relative h-[70vh] bg-cover bg-center flex items-end px-[12%] py-20'
          style={{backgroundImage: `url(${car.image})` }}>
          <div className='absolute inset-0 cars-det-section'></div>
          <div className='relative z-10'>
            <h6 className='uppercase text-xl tracking-widest text-red-500 font-bricolage'>
              Luxury Cars
            </h6>
            <h1 className='text-4xl lg:text-6xl font-bold font-bricolage'>
              {car.name}
            </h1>
          </div>
        </div>
      </div>

      <div className='flex flex-col lg:flex-row gap-10 px-[12%] py-14'>
        <div className='flex-1 space-y-12'>
          <section className='text-white'>
            <h2 className='text-2xl font-bold mb-4 font-bricolage'>
              General Information
            </h2>
            <p className='text-gray-400 text-sm mb-4'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, delectus. Est ullam veniam eum neque sequi 
              aut similique a ipsum accusantium.
            </p>
            <ul className='space-y-2 text-sm text-gray-300'>
              <li className='flex items-center hover:text-white transition'>
                <i className='ri-check-line text-red-600 mr-2'></i>
                24/7 Roadside Assistance
              </li>
              <li className='flex items-center hover:text-white transition'>
                <i className='ri-check-line text-red-600 mr-2'></i>
                Free Cancellation & Return
              </li>
              <li className='flex items-center hover:text-white transition'>
                <i className='ri-check-line text-red-600 mr-2'></i>
                Pay at Arrival
              </li>
            </ul>
          </section>

          <section className='text-white'>
            <h2 className='text-2xl text-white font-bold mb-4 font-bricolage'>Rental Conditions</h2>
            <div className='space-y-4'>
              {rentalCondition.map((item, index) => (
                <div key={index} className='bg-[#1a1a1a] rounded-xl overflow-hidden'>
                  <div
                    onClick={() => toggleAccordion(index)}
                    className='cursor-pointer px-6 py-4 flex justify-between items-center hover:bg-[#2a2a2a] transition duration-300'>
                      <span className='font-medium text-sm'>
                        {index + 1}
                        {item.title}
                      </span>
                      <i className={`ri-arrow-${openIndex === index ? 'up' : 'down'}-s-line text-red-600`}></i>
                    </div>
                    <div className={`px-6 text-sm text-gray-400 overflow-hidden transition-all duration-500 ease-in-out ${
                      openIndex === index 
                      ? 'max-h-[300px] pt-5 pb-4' : 'max-h-0 pt-0'
                    }`}>
                      {openIndex === index && (
                        <div>{item.description}</div>
                      )}
                    </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className='w-full lg:w-[320px] space-y-6 bg-[#1a1a1a] rounded-2xl p-6 shadow-md h-full'>
          <div className='text-center'>
            <p className='text-5xl font-bold text-white font-bricolage'>
              ${car.price} <span className='text-sm font-medium font-bricolage text-white'>/ Rent Per Day</span>
            </p>
          </div>
          <ul className='space-y-3 text-sm text-gray-300'>
            <li className='flex justify-between'>
              <span>
                <i className='ri-door-line text-red-600 mr-2'></i>
                Doors
              </span>
              <span>2</span>
            </li>
            <li className='flex justify-between'>
              <span>
                <i className='ri-user-line text-red-600 mr-2'></i>
                Passengers
              </span>
              <span>2</span>
            </li>
            <li className='flex justify-between'>
              <span>
                <i className='ri-settings-2-line text-red-600 mr-2'></i>
                Transmission
              </span>
              <span>{car.transmission}</span>
            </li>
            <li className='flex justify-between'>
              <span>
                <i className='ri-suitcase-line text-red-600 mr-2'></i>
                Luggage
              </span>
              <span>2 Badge</span>
            </li>
            <li className='flex justify-between'>
              <span>
                <i className='ri-snowflake-line text-red-600 mr-2'></i>
                Air Condition
              </span>
              <span>Yes</span>
            </li>
            <li className='flex justify-between'>
              <span>
                <i className='ri-user-star-line text-red-600 mr-2'></i>
                Age
              </span>
              <span>25</span>
            </li>
          </ul>
          <div className='flex gap-3'>
            <button
              onClick={() => setShowModal(true)}
              className='flex-1 bg-red-600 text-white text-[20px] rounded-xl py-2 hover:bg-red-700 transition font-bricolage'>
                Rent Now
              </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4'>
          <div className='bg-[#0d0d0d]/90 border border-red-600/30 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden'>
            <div className='bg-red-600 px-6 py-4 flex items-center justify-between'>
              <h2 className='text-xl font-bold text-white font-bricolage'>Book Your Dream Car</h2>
              <button
                onClick={() => setShowModal(false)}
                className='text-white text-2xl hover:scale-110 transition'>
                  <i className='fa-solid fa-xmark'></i>
                </button>
            </div>

            <form className='p-6 space-y-6 my-2 popup-form' onSubmit={(e) => {
              e.preventDefault();
              setShowModal(false);
              setShowSuccessModal(true);
            }}>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                <div className='relative'>
                  <input type="text" placeholder='Full name'
                    className='w-full h-[50px] ps-3 bg-[#121212] text-white rounded-sm border' />
                </div>
                <div className='relative'>
                  <input type="text" placeholder='Email'
                    className='w-full h-[50px] ps-3 bg-[#121212] text-white rounded-sm border' />
                </div>
                <div className='relative'>
                  <input type="text" placeholder='Number'
                    className='w-full h-[50px] ps-3 bg-[#121212] text-white rounded-sm border' />
                </div>
                <div className='relative'>
                  <select className='w-full h-[50px] ps-3 bg-[#121212] text-white rounded-md border appearance-none'>
                    <option value="">Choose Car Type</option>
                    <option value="">Luxury</option>
                    <option value="">Sport</option>
                    <option value="">SUVs</option>
                    <option value="">Luxury Sedan</option>
                  </select>
                </div>
                <div className='relative'>
                  <select className='w-full h-[50px] ps-3 bg-[#121212] text-white rounded-md border appearance-none'>
                    <option value="">Pick Location</option>
                    <option value="">Dubai</option>
                    <option value="">Hanow</option>
                    <option value="">Malang</option>
                    <option value="">Abu Dhabi</option>
                  </select>
                </div>
                <div className='relative w-full cursor-pointer flex items-center'>
                    <DatePicker
                      selected={pickUpDate}
                      onChange={(date) => setPickUpDate(date)}
                      dateFormat='dd MMM yyyy'
                      placeholderText='Pick Up Date'
                      ref={datePickerRef}
                      className={`w-full h-[50px] ps-3 bg-[#121212] text-white rounded-md border ${!pickUpDate ? 'text-gray-400' : ''}`}
                      calendarClassName='dark-datepicker'
                      popperPlacement='bottom-start' />
      
                    <i className='ri-calendar-line absolute right-3 text-[#e8021f] pointer-events-none'></i>
                </div>
                <div className='relative'>
                  <select className='w-full h-[50px] ps-3 bg-[#121212] text-white rounded-md border appearance-none'>
                    <option value="">Drop Off Location</option>
                    <option value="">Dubai</option>
                    <option value="">Hanow</option>
                    <option value="">Malang</option>
                    <option value="">Abu Dhabi</option>
                  </select>
                </div>
                <div className='relative cursor-pointer items-center flex'>
                    <DatePicker
                      selected={dropOffDate}
                      onChange={(date) => setDropOffDate(date)}
                      dateFormat='dd MMM yyyy'
                      placeholderText='Drop Off Date'
                      ref={returnPickerRef}
                      className={`w-full h-[50px] ps-3 bg-[#121212] text-white rounded-md border ${!dropOffDate ? 'text-gray-400' : ''}`}
                      calendarClassName='dark-datepicker'
                      popperPlacement='bottom-start' />
      
                    <i className='ri-calendar-line absolute right-3 text-[#e8021f] pointer-events-none'></i>
                </div>
                <div className='relative col-span-2'>
                  <textarea rows={3} placeholder='Send Message'
                    className='w-full p-3 bg-[#121212] text-white rounded-md border'></textarea>
                </div>

              </div>
              <button type='submit' className='w-full py-3 text-lg rounded-full bg-red-600 text-white hover:bg-black font-bricolage 
              transition-colors duration-300 cursor-pointer'>
                Rent Now
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default CarDetails