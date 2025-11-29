import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1656172003765-212001035c67?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      color: 'blue',
      tag: "Average"
    },
    {
      img: 'https://images.unsplash.com/photo-1661747675166-5cf96bd5d0dc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735',
      intro: '',
      color: 'lightseagreen',
      tag: 'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1746652433560-fb39d6136620?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro: '',
      color: 'gray',
      tag: 'Underserved'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735',
      intro: '',
      color: 'pink',
      tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1763063556535-5f6174a5c5d4?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      color: 'indigo ',
      tag: 'Under'
    }
  ];

  return (
    <div>
      <Section1 users={users} />
    </div>
  )
}

export default App
