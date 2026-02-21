import React from 'react'

import Card from "./components/Card"

const App = () => {
 const jobOpenings = [
  {
    logo: "https://tse3.mm.bing.net/th/id/OIP.BEUTMsqITs1iT6S9QzThYAHaHa?pid=ImgDet&w=194&h=194&c=7&o=7&rm=3",
    company: "Amazon",
    postedDaysAgo: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/011/598/471/original/google-logo-icon-illustration-free-vector.jpg",
    company: "Google",
    postedDaysAgo: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salary: "$95/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1024px-Microsoft_logo.svg.png?20210729021049",
    company: "Microsoft",
    postedDaysAgo: "1 week ago",
    post: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    salary: "$140/hr",
    location: "Hyderabad, India"
  },
  {
    logo: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003",
    company: "Netflix",
    postedDaysAgo: "1 day ago",
    post: "Product Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    salary: "$80/hr",
    location: "Remote"
  },
  {
    logo: "https://toppng.com/uploads/preview/spotify-icon-green-logo-spotify-logo-png-hd-11562850769m45tulb4kl.png",
    company: "Spotify",
    postedDaysAgo: "3 days ago",
    post: "UX Researcher",
    tag1: "Full Time",
    tag2: "Mid Level",
    salary: "$100/hr",
    location: "Berlin, Germany"
  },
  {
    logo: "https://assets.entrepreneur.com/content/3x2/2000/1405612741-airbnb-why-new-logo.jpg",
    company: "Airbnb",
    postedDaysAgo: "6 days ago",
    post: "Visual Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    salary: "$110/hr",
    location: "San Francisco, USA"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/022/424/230/original/tesla-logo-editorial-free-vector.jpg",
    company: "Tesla",
    postedDaysAgo: "4 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    salary: "$105/hr",
    location: "Austin, USA"
  },
  {
    logo: "https://vectorseek.com/wp-content/uploads/2021/01/Adobe-Logo-Vector-600x600.jpg",
    company: "Adobe",
    postedDaysAgo: "1 week ago",
    post: "Interaction Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    salary: "$90/hr",
    location: "London, UK"
  },
  {
    logo: "https://cdn.freebiesupply.com/logos/large/2x/shopify-logo-png-transparent.png",
    company: "Shopify",
    postedDaysAgo: "1 week ago",
    post: "Design Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    salary: "$130/hr",
    location: "Toronto, Canada"
  },
  {
    logo: "https://tse2.mm.bing.net/th/id/OIP.g8UpF0T4hH2LqV8pSuVCZQAAAA?pid=ImgDet&w=191&h=195&c=7&o=7&rm=3",
    company: "Zoom",
    postedDaysAgo: "1 week ago",
    post: "Mobile UI Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    salary: "$85/hr",
    location: "Singapore"
  }
];


  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){
       return <div key={idx}>
         <Card  company={elem.company} salary={elem.salary} post={elem.post}
        logo={elem.logo} tag1={elem.tag1} tag2={elem.tag2} location = {elem.location}
        postedDaysAgo={elem.postedDaysAgo}/>
        </div>
      })}
    </div>
  )
}

export default App