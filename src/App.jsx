import React from 'react'
import Navbar from './components/Navbar'
import Card from './components/Card'

const App = () => {
  const users = [
  {
    fullName: "Virat Kohli",
    title: "Indian Cricketer",
    profile: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Virat_Kohli.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Virat_Kohli_India.jpg",
    likesCount: "245k",
    postCount: "520",
    viewsCount: "1.2M",
    followed: true
  },
  {
    fullName: "MS Dhoni",
    title: "Former Captain",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.AOv1gz-rEdc1UaetfI0xZAHaE-%3Fpid%3DApi&f=1&ipt=6371597612d78674f64723c654508e198e02f140d673962999ed297d45dd14b8&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/5/5e/MS_Dhoni_practice.jpg",
    likesCount: "310k",
    postCount: "430",
    viewsCount: "980k",
    followed: false
  },
  {
    fullName: "Rohit Shrma",
    title: "Indian Captain",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.kulxgs5aIQOv2MHaSZO1tgHaEK%3Fpid%3DApi&f=1&ipt=cb5a6576bac038ac14513031cbb25d8b6bf9ec2e1e5ee4cbcf327bc3ad62a9dd&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Rohit_Sharma_batting.jpg",
    likesCount: "190k",
    postCount: "410",
    viewsCount: "750k",
    followed: true
  },
  {
    fullName: "Sachin Tendulkar",
    title: "Master Blaster",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIF.T4ypaljodFsusPLjW2D4ww%3Fpid%3DApi&f=1&ipt=f749f85aa1de2665744b171a26e39f888eeb147d9ba58fd2168a68f5516e5107&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/2/25/Sachin_Tendulkar_batting.jpg",
    likesCount: "400k",
    postCount: "610",
    viewsCount: "1.5M",
    followed: true
  },
  {
    fullName: "Hardik Pandya",
    title: "All-Rounder",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.H51ZMEOE4gxLwHE7FwstpwHaE8%3Fpid%3DApi&f=1&ipt=56d1197d09959ae741fa205560d7c4825cee3e2e7aeb6caa917ebe1a4385e070&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Hardik_Pandya_batting.jpg",
    likesCount: "160k",
    postCount: "350",
    viewsCount: "640k",
    followed: false
  },
  {
    fullName: "Jasprit Bumrah",
    title: "Fast Bowler",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.Q7k8Mgup2IA-XOGEWeIuSgHaEK%3Fpid%3DApi&f=1&ipt=0399cb66dcaf047651dd85dda8ca4b2157898a676eae56bb41ca341aa98a23fa&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Jasprit_Bumrah_bowling.jpg",
    likesCount: "145k",
    postCount: "280",
    viewsCount: "520k",
    followed: true
  },
  {
    fullName: "KL Rahul",
    title: "Wicketkeeper ",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.aieEDr_xz7EyWauvLgJy1AHaFj%3Fpid%3DApi&f=1&ipt=a29e3a03145c7c71b38f2f43a7e7b3a81138e1480fbb2948bfe525e0bc0a4527&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/7/7b/KL_Rahul_batting.jpg",
    likesCount: "130k",
    postCount: "300",
    viewsCount: "480k",
    followed: false
  },
  {
    fullName: "Shubman Gill",
    title: " Indian Batsman",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.EO6pfILZiJTtG24IbOGoFQHaE8%3Fpid%3DApi&f=1&ipt=570cc7dcfa6c7ab4d1aed92bdc08d94eea6bd1cdec1213253c4c93608583bf38&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Shubman_Gill_batting.jpg",
    likesCount: "115k",
    postCount: "210",
    viewsCount: "390k",
    followed: true
  },
  {
    fullName: "Ravi Jadeja",
    title: "Spin All-Rounder",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.UEbFaIopiOamx6Smf2TrHwHaEK%3Fpid%3DApi&f=1&ipt=b11bd08d0e21f44e47dde37f5367b8f2b87a52c64352f054b7846263bd8e2ddb&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Ravindra_Jadeja_fielding.jpg",
    likesCount: "155k",
    postCount: "340",
    viewsCount: "560k",
    followed: false
  },
  {
    fullName: "Babar Azam",
    title: "Pakistan Captain",
    profile: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.2UEqr4SUPr0M9BuDrJyNXgAAAA%3Fpid%3DApi&f=1&ipt=2698872af6610983f0630dc72121eae0b24d16918b6c55eafaf48cd831226eac&ipo=images",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/4/42/Babar_Azam_batting.jpg",
    likesCount: "220k",
    postCount: "370",
    viewsCount: "820k",
    followed: true
  }
];



  return (
    <div className='relative h-screen w-screen '>
      <img src="https://images.unsplash.com/photo-1514519273132-6a1abd48302c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNreXxlbnwwfDB8MHx8fDA%3D" alt="" className=' absolute inset-0 h-full w-full object-cover z-0' />
      <div className='absolute top-0 left-0 w-full z-10'>
        <Navbar/>
      </div>
      <div className='absolute top-30 left-10 flex flex-wrap gap-20 '>


      {users.map(function(elem,index){
        return <Card key={index} user={elem} />
      })}
      </div>
      
    </div>
  )
}

export default App
