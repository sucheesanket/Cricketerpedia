import React from 'react'

const Card = ({user}) => {
  return (
    <div>
      <div className='h-60 w-56 bg-gray-300 cursor-pointer relative rounded-2xl'>
        <img src={user.profile} alt="" className='h-20 w-20 object-cover rounded-full absolute left-19 top-8 ' />
        <h1 className='absolute left-19 top-30'>{user.fullName}</h1>
        <p className='absolute left-15 top-35'>{user.title}</p>
        <div className='flex px-6 items-center justify-between absolute gap-8 top-44'>
            <p>{user.likesCount} <br />Likes</p>
            <p>{user.postCount} <br />Posts</p>
            <p>{user.viewsCount} <br />Views</p>
        </div>
        

      </div>
    </div>
  )
}

export default Card
