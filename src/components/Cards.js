import React,{useState} from 'react'
import Card from './Card'

const Cards = ({courses,category}) => {
    let allCourses=[];
    const [likedCourses, setLikedCourses] = useState([])

    const getCourses=()=>{
        if(category==='All'){
            Object.values(courses).forEach((courseCategory)=>{
                courseCategory.forEach((course)=>{
                    allCourses.push(course);
                })
            })
            return allCourses;
        }

        else{
            // specific category ka array data pass karna hai
            return courses[category];
        }
    }


  return (
    <div className='flex flex-wrap justify-center gap-3 mb-3'>
     {
        getCourses().map((course)=>{
            return <Card course={course} key={course.id} likedCourses={likedCourses} setLikedCourses={setLikedCourses}></Card>
        })
     }
    </div>
  )
}

export default Cards;
