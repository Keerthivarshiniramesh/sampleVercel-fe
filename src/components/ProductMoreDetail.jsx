import React from 'react'
import { useParams } from 'react-router-dom';

export default function ProductMoreDetail() {

    const products = [
  {
    id: 101,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    rating: 4.5,
    inStock: true
  },
  {
    id: 102,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 2499,
    rating: 4.7,
    inStock: true
  },
  {
    id: 103,
    name: "LED Desk Lamp",
    category: "Home Office",
    price: 1199,
    rating: 4.2,
    inStock: false
  },
  {
    id: 104,
    name: "USB-C Multiport Hub",
    category: "Accessories",
    price: 1499,
    rating: 4.4,
    inStock: true
  },
  {
    id: 105,
    name: "Noise-Cancelling Headphones",
    category: "Audio",
    price: 4999,
    rating: 4.8,
    inStock: true
  },
  {
    id: 106,
    name: "Ergonomic Laptop Stand",
    category: "Home Office",
    price: 999,
    rating: 4.3,
    inStock: true
  },
  {
    id: 107,
    name: "Portable Bluetooth Speaker",
    category: "Audio",
    price: 1899,
    rating: 4.6,
    inStock: false
  },
  {
    id: 108,
    name: "1TB External SSD",
    category: "Storage",
    price: 6499,
    rating: 4.9,
    inStock: true
  },
  {
    id: 109,
    name: "1080p HD Webcam",
    category: "Electronics",
    price: 2199,
    rating: 4.1,
    inStock: true
  },
  {
    id: 110,
    name: "Water-Resistant Laptop Backpack",
    category: "Accessories",
    price: 1599,
    rating: 4.5,
    inStock: true
  }
];


const {proName} = useParams()

console.log("Po:", proName)

// fetch particular ID from the products

const currentId = products.find(pro => pro.id === Number(proName))

console.log("Current Id:", currentId)

  return (
    <div>
        <p>htr</p>

<h1>Name :</h1> <p>{currentId.name}</p>
<h1>Price :</h1> <p>{currentId.price}</p>
    </div>
  )
}
