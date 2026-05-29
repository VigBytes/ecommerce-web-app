import React from 'react'
import { assets } from '../assets/assets'
const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div>
                    <img src={assets.logo} alt="" className="mb- w-32 " />
                    <p className="w-full md:w-2/3 text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut architecto autem consectetur maiores quisquam illo quas delectus nemo, quae modi doloribus ut eaque consequatur, voluptas laboriosam dignissimos voluptates ipsam culpa.</p>
                </div>

                <div>
                    <p className="text-xl font-medium mb-5">COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>

                    </ul>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+1-212-456-7890</li>
                        <li>contact@foreveryou.com</li>
                    </ul>
                </div>


            </div>


            <div>
                <hr />
                <p className="py-5 text-sm text-center">Copyright 2026@ forever.com - All Rights Resereved</p>
            </div>

        </div>
    )
}

export default Footer
