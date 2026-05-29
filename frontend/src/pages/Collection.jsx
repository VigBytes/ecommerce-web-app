import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
import SearchBar from './SearchBar';
const Collection = () => {
  const {search,showSearch}=useContext(ShopContext);
const [sortType,setSortType]=useState('relevent');
  const { products } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);

  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item != e.target.value));
    } else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item != e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  }
  
useEffect(() => {
  if (!products) return;
   let productsCopy = [...products];
   if(search&&showSearch){
      productsCopy=productsCopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
   }
 

  // FILTER
  if (category.length > 0) {
    productsCopy = productsCopy.filter(item =>
      category.includes(item.category)
    );
  }

  if (subCategory.length > 0) {
    productsCopy = productsCopy.filter(item =>
      subCategory.includes(item.subCategory)
    );
  }

  // SORT
  if (sortType === "low-high") {
    productsCopy.sort((a, b) => a.price - b.price);
  } else if (sortType === "high-low") {
    productsCopy.sort((a, b) => b.price - a.price);
  }

  setFilterProducts(productsCopy);

}, [products, sortType, category, subCategory,search,showSearch]);

  return (
    <div className='flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10 '>

      {/* filter options */}
      <div className="min-w-60">
        <p className='text-xl my-2 flex items-center cursor-pointer gap-2' onClick={() => setShowFilter(!showFilter)}>FILTERS
          <img src={assets.dropdown_icon} alt="" className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''} `} />
        </p>
        {/* Categoty Filter */}

        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="text-sm mb-3 font-medium">CATEGORIES</p>

          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className='flex gap-2'>
              <input type="checkbox" name="" id="" onChange={toggleCategory} value={'Men'} />Men
            </p>

            <p className='flex gap-2'>
              <input type="checkbox" name="" id="" onChange={toggleCategory} value={'Women'} />Women
            </p>

            <p className='flex gap-2'>
              <input type="checkbox" name="" id="" onChange={toggleCategory} value={'Kids'} />Kids
            </p>
          </div>
        </div>
        {/* Sub Category */}
        <div className={`border border-gray-300 pl-5 my-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="text-sm mb-3 font-medium">TYPE</p>

          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className='flex gap-2'>
              <input type="checkbox" name="" id="" value={'Topwear'} onChange={toggleSubCategory} />Topwear
            </p>

            <p className='flex gap-2'>
              <input type="checkbox" name="" id="" value={'Bottomwear'} onChange={toggleSubCategory} />Bottomwear
            </p>

            <p className='flex gap-2'>
              <input type="checkbox" name="" id="" value={'Winterwear'} onChange={toggleSubCategory} />Winterwear
            </p>
          </div>
        </div>

      </div>

      {/* Rightside */}

      <div className="flex-1">

        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={'ALL'} text2={'COLLECTIONS'}></Title>
          {/* Product sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevent">Sort by:relevent</option>
            <option value="low-high">Sort by:Low to High</option>
            <option value="high-low">Sort by:High to Low</option>
          </select>
        </div>
        {/* Map Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {
            filterProducts.map((item, index) => (<ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image}></ProductItem>))
          }
        </div>

      </div>


    </div>
  )
}

export default Collection
