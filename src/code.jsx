import { useQuery ,useMutation,useQueryClient} from "@tanstack/react-query";
import { useState } from "react";
import axios from "axios";

export default function Useproduct() {
  const queryclient = useQueryClient();//it gives the access to the react querycache mananger
  
//firstly fetching the api 
//defining the fetch api for the usequery
  const fetchdata= async()=>{
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts")
    const data = res.data;
 //  console.log(data.slice(0,5));
    return data
  }

  //for the input data for post 
  const[title,setitle] =useState("")

//for the mutation , only this funtion need for the mutation
  //definig the mutation function 
  const mutation = useMutation({
    mutationFn:(newpost)=>{
      return axios.post("https://jsonplaceholder.typicode.com/posts",newpost);
    },


    //handling the error and success status 
    onSuccess:(newpost)=>{
      console.log(" data successfully posted/uploaded",newpost.data);
      queryclient.invalidateQueries({queryKey:['post']})
      
    },
    onError:()=>{
      console.log("there is an error in this API")
    }


  })



 //then call the query for the data
  const {data,error,isLoading} = useQuery({
    queryFn:fetchdata,
    queryKey:['post']
  })

  if(isLoading) return <h1>data is loading .....</h1>
  if(error) return <p>something went wrong in the api</p>


  

//handle the data for the mutation in the handleclick button
const handleclick=()=>{
  mutation.mutate({
    userId:1,
    id:1,
    title:"post from the vs code",
    body:"the first post"

  })
}
//from the submit button from the input
const sumbit=()=>{
  mutation.mutate({
    userId:1,
    id:1,
    title:title,
    body:"the second post"

  })
}



//for ui-------------------------------------------------------------------

  return(


    
    <div>
      <button  onClick={handleclick} disabled={mutation.isPending}>ADD THE POST</button>
      <input type="text" placeholder="enter the post" onChange={(e)=> setitle(e.target.value)} />
      <button onClick={sumbit}>subit</button>

      <p>data list</p>
      {data.slice(0,5).map( (item) =>(
        <div key={item.id} className="mb-5 w-50 ">
          <h2>
            {item.title}
          </h2>
          <p>
            {item.body}
          </p>

        </div>

        
      ))}
    </div>
  )

}
