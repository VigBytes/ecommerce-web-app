import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');

  const {
    navigate,
    cartItems,
    getCartAmount,
    delivery_fee,
    backendUrl,
    token, products
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: ''
  });

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }


  return (
    <form className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* --------Left Side--------- */}
      <div className='flex flex-col gap-4 w-full sm:w-[50%]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>

        <div className='flex gap-3'>
          <input
            name='firstName'
            required
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            type='text'
            placeholder='First Name'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          />

          <input
            name='lastName'
            required
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
            type='text'
            placeholder='Last Name'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          />
        </div>

        <input
          name='email'
          required
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          type='email'
          placeholder='Email Address'
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
        />

        <input
          name='street'
          required
          onChange={(e) =>
            setFormData({ ...formData, street: e.target.value })
          }
          type='text'
          placeholder='Street'
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
        />

        <div className='flex gap-3'>
          <input
            name='city'
            required
            onChange={(e) =>
              setFormData({ ...formData, city: e.target.value })
            }
            type='text'
            placeholder='City'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          />

          <input
            name='state'
            required
            onChange={(e) =>
              setFormData({ ...formData, state: e.target.value })
            }
            type='text'
            placeholder='State'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          />
        </div>

        <div className='flex gap-3'>
          <input
            name='zipCode'
            required
            onChange={(e) =>
              setFormData({ ...formData, zipCode: e.target.value })
            }
            type='number'
            placeholder='Zip Code'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          />

          <input
            name='country'
            required
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
            type='text'
            placeholder='Country'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
          />
        </div>

        <input
          name='phone'
          required
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          type='tel'
          placeholder='Mobile Number'
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
        />
      </div>

      {/* --------Right Side--------- */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />

          <div className='flex gap-3 flex-col lg:flex-row'>
            <div
              onClick={() => setMethod('stripe')}
              className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''
                  }`}
              ></p>
              <img
                src={assets.stripe_logo}
                alt='Stripe'
                className='h-5 mx-4'
              />
            </div>

            <div
              onClick={() => setMethod('razorpay')}
              className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''
                  }`}
              ></p>
              <img
                src={assets.razorpay_logo}
                alt='Razorpay'
                className='h-5 mx-4'
              />
            </div>

            <div
              onClick={() => setMethod('cod')}
              className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''
                  }`}
              ></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>
                CASH ON DELIVERY
              </p>
            </div>
          </div>

          <div className='w-full text-end mt-8'>
            <button
              type='submit'
              className='bg-black text-white px-16 py-3 text-sm'
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;