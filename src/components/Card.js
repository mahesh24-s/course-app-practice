import React from 'react'
import {FcLike,FcLikePlaceholder} from'react-icons/fc'
import {toast} from'react-toastify'

const Card = ({course,likedCourses,setLikedCourses}) => {
    function clickHandler(){
        if(likedCourses.includes(course.id)){
            // pehle se like hua pada hai, then removing that course after clicked again
            setLikedCourses((prev)=>prev.filter((cid) => (cid !== course.id) ) )
            toast.warning("Like removed!");
        }
        else{
            // pehle se liked nahi hua, then adding that course to liked
            if(likedCourses.length === 0){
                setLikedCourses([course.id]);
            }
            
            else{
                setLikedCourses((prev)=>[...prev, course.id]);
            }
            toast.success("Liked Successfully");
        }
    }
    
  return (
    <div className='w-[300px] bg-bgDark bg-opacity-80 rounded-md overflow-hidden'>
        <div className='relative'>
            <img src={course.image.url} alt='' />

            <div className='absolute w-[30px] h-[30px] bg-white rounded-full right-2 -bottom-2 grid place-items-center'>
                <button onClick={clickHandler}>
                   {
                    likedCourses.includes(course.id)?
                    (<FcLike fontSize="1.6rem"/>)
                    : 
                    <FcLikePlaceholder fontSize="1.6rem"/>
                   }
                </button>
            </div>
        </div>


        <div className='p-3'>
            <p className='text-white font-semibold text-lg leading-5'>{course.title}</p>
            <p className='text-white mt-2'>
                {
                    course.description.length > 100?
                    `${course.description.slice(0, 100)}...`
                    :
                    course.description
                }
            </p>
        </div>
      
    </div>
  )
}

export default Card;
