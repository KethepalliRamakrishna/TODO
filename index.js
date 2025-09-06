    let form=document.getElementById("form")
    let input=document.getElementById("input")
    let msgs=document.getElementById("msgs")
    let posts=document.getElementById("posts")

    form.addEventListener("submit",(event)=>{
            event.preventDefault();
            console.log("On-Button clicked");
            formValidation()
        });
        let formValidation=()=>{
            if(input.value===""){
                msgs.innerHTML="TODO List is not Empty";
                console.log("False")
            }else{
                console.log("success");
                msgs.innerHTML="";
                acceptData();
                createPosts();  
                
            }
        }
        let data={}
        let acceptData=()=>{
            data["Text"]=input.value
            console.log(data)
            
        }
        let createPosts=()=>{
            posts.innerHTML+=`
            <div>
            <p>${data.Text}</p>   
                    <span class="options">
                        <i class="fa fa-edit" onclick="editPost(this)"> </i> 
                        <i class="fa fa-trash" onclick="deletePost(this)"> </i> 
                    </span>     
                </div>`;
                
                input.value="";

        }

        let deletePost=(e)=>{
            
            e.parentElement.parentElement.remove();
        }

        let editPost=(e)=>{
           input.value= e.parentElement.previousElementSibling.innerHTML;
            e.parentElement.parentElement.remove();
        }
        

