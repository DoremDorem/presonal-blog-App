//url security
let user=sessionStorage.getItem("User");

if(user==null){
   window.location="http://127.0.0.1:5500/index.html?";
}
//logou coding
let logoutBtn=document.querySelector("#logout-btn");
let userD=document.querySelector("#user-name");
let luser=document.querySelector("#luser-name")
logoutBtn.onclick=()=>{
    logoutBtn.innerHTML="please wait...";
    setTimeout(function(){
        logoutBtn.innerHTML="Logout";
        window.location="http://127.0.0.1:5500/index.html?";
        sessionStorage.removeItem("User");
    },3000) 
}
let userdata=JSON.parse(sessionStorage.getItem("User"));
let User=userdata.email.split("@")[0];
let lUser=userdata.email.split("@")[0][0];
luser.innerHTML=lUser;
let u_data=userdata.fname.split("0")[0];
console.log(u_data);
userD.innerHTML="Welcome"+" "+u_data;
//home search

//userD.innerHTML=u_data;

// control navbaar
const toggleFunc=()=>{
    let menuBtn=document.querySelector("#menu-btn");
    let sideNav=document.querySelector(".side-nav");
    let page=document.querySelector(".page");
    menuBtn.onclick=()=>{
       let open=sideNav.classList.contains("open");
       if(open){
        sideNav.classList.add("close");
        sideNav.classList.remove("open");
        page.classList.add("close");
        page.classList.remove("open");
       } 
       else{
        sideNav.classList.add("open");
        sideNav.classList.remove("close");
        page.classList.add("open");
        page.classList.remove("close");
       } 
    }
}


// routing coding
const dynamicRequestFunc=()=>{
     let allBtn=document.querySelectorAll(".collapse-btn");
     for(let btn of allBtn){
        btn.onclick=(e)=>{
          let link=e.target.getAttribute("access-link");
          dynamicAjaxFunc(link);
        }
     }
}
const dynamicAjaxFunc=(link)=>{
    let pageNav=document.querySelector(".page-nav");
    let ajax=new XMLHttpRequest();
    ajax.open("GET",link,true);
    ajax.send();
    //ajax response
    ajax.onload=()=>{
      pageNav.innerHTML=ajax.response;
      toggleFunc();
      if(link=="dynamic/cat_design.html"){
        cateogryFunc();
      }
      else if(link=="dynamic/blog_design.html"){
        blogFunc();
      }
      else if(link=="dynamic/profile.html"){
        profileSave();
      }
      else if(link=="dynamic/profileview.html"){
        profileView();
      }
      else if(link=="dynamic/product_design.html"){
        createProductFunc();
      }
    }
   
}
dynamicRequestFunc();


//start cateopgry coding
let allCatData=[];
const fetchDataFunc=(key)=>{
    if(localStorage.getItem(key)!=null){
        let data=JSON.parse(localStorage.getItem(key));
        return data;
    }
    else{
        return [];
    }
}

const formatDate=(data)=>{
    const date=new Date(data);
    let yy=date.getFullYear();
    let mm=date.getMonth()+1;
    let dd=date.getDate();
    let time=date.toLocaleTimeString();
    dd=dd<10 ? "0"+dd : dd;
    mm=mm<10 ? "0"+mm:mm;
    return`${dd}-${mm}-${yy} ${time}`;
  }
const cateogryFunc=()=>{
    let cateogryForm=document.querySelector(".cateogry-form");
    allCatData=fetchDataFunc(User+"__allCatData");
    let addField=document.querySelector(".add-field");
    let inputBox=document.querySelector(".input-box");
    addField.onclick=()=>{
        inputBox.innerHTML+=`
         <div>
            <input type="text" required class="form-control mb-2 mt-3" placeholder="cateogry">
            <i class="fa fa-trash float-end mb-2 text-danger del-btn" style="cursor:pointer;"></i>
         </div>
        `;
        let delBtn=inputBox.querySelectorAll(".del-btn");
        for(let btn of delBtn){
            btn.onclick=function(){
                this.parentElement.remove();
            }
        }
    }
    // create catoegry coding
    cateogryForm.onsubmit=(e)=>{
           e.preventDefault();
           let allInput=cateogryForm.querySelectorAll("INPUT");
           for(let input of allInput){
            allCatData.push({
                createdAt:new Date(),
                cateogry:input.value
            });
           }
           localStorage.setItem(User+"__allCatData",JSON.stringify(allCatData));
           swal("Good","insert","success");
           cateogryForm.reset("");
           getcatData();
    }

    //read cateogry data
    let catList=document.querySelector(".cat-list");
    const getcatData=()=>{
        catList.innerHTML="";
        allCatData.forEach((data,index)=>{
            let dataStr=JSON.stringify(data);
            let finaldata=dataStr.replace(/"/g,"'");
            catList.innerHTML+=`
            
                  <tr>
                    <td>${index+1}</td>
                    <td>${data.cateogry}</td>
                    <td>${formatDate(data.createdAt)}</td>
                    <td>
                        <button class="bg-danger btn text-white del-btn" index="${index}"><i class="fa fa-trash"></i></button>
                        <button class="bg-info text-white btn edit-btn" index="${index}" data="${finaldata}"><i class="fa fa-edit"></i></button>
                    </td>
                </tr>
            `;
        })
        //delete coding
        let alldelBtn=catList.querySelectorAll(".del-btn");
        for(let btn of alldelBtn){
            btn.onclick=()=>{
                index=btn.getAttribute("index");
                swal({
                    title: "Are you sure?",
                    text: "Once deleted, you will not be able to recover this cateogry!",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                  })
                  .then((willDelete) => {
                    if (willDelete) {
                      allCatData.splice(index,1);
                      localStorage.setItem(User+"__allCatData",JSON.stringify(allCatData));
                      getcatData();
                      swal("Poof! Your cateogry has been deleted!", {
                        icon: "success",
                      });
                    } else {
                      swal("Your cateogry is safe!");
                    }
                  });
            }
        }
        //update coding
        let allEBtn=catList.querySelectorAll(".edit-btn");
        let allInput=cateogryForm.querySelectorAll("INPUT");
        let allbtn=cateogryForm.querySelectorAll("BUTTON");
        for(let btn of allEBtn){
            btn.onclick=()=>{
                index=btn.getAttribute("index");
                let dataStr=btn.getAttribute("data");
                let finaldata=dataStr.replace(/'/g,'"');
                let data=JSON.parse(finaldata);
                allInput[0].value=data.cateogry;
                allbtn[0].disabled=true;
                allbtn[1].disabled=true;
                allbtn[2].disabled=false;
                allbtn[2].onclick=()=>{
                for(let input of allInput){   
                var data={
                    createdAt:new Date(),
                    cateogry:input.value
                } 
            }
                allCatData[index]=data;
                localStorage.setItem(User+"__allCatData",JSON.stringify(allCatData));
                swal("Good!","cateogry upadated succesfully!")
                getcatData();
                allbtn[0].disabled=false;
                allbtn[1].disabled=false;
                allbtn[2].disabled=true;
            }
        }
    }
}
    getcatData();

let Csearch=document.querySelector("#Csearch");
Csearch.oninput=()=>{
    search();
}
const search=()=>{
    let value=Csearch.value.toLowerCase();
    let tr=catList.querySelectorAll("TR");
    let i;
    for(i=0;i<tr.length;i++){
        allTd=tr[i].querySelectorAll("TD");
        catName=allTd[1].innerHTML;
        if(catName.toLowerCase().indexOf(value)!=-1){
            tr[i].style.display="";
        }
        else{
            tr[i].style.display="none";
        }
    }
}   

}

const blogFunc=()=>{
    let allBlogData=[];
    let url="";
    allBlogData=fetchDataFunc(User+"__allBlogData");
    let user=JSON.parse(localStorage.getItem(User+"__allCatData"));
    let blogForm=document.querySelector(".blog-form");
    let allbInput=document.querySelectorAll("INPUT");
    console.log(allbInput);
    let catSelect=blogForm.querySelector("select");
    for(let data of user){
        catSelect.innerHTML+=`
           <option>${data.cateogry}</option>
        `;
    }
    //create blog
    blogForm.onsubmit=(e)=>{
        e.preventDefault();
        let data={
            createdAt:new Date(),
            cateogry:catSelect.value,
            blogName:allbInput[0].value,
            discription:allbInput[1].value,
            blogPic:url==="" ? "user1.png" : url,
        }
        allBlogData.push(data);
        localStorage.setItem(User+"__allBlogData",JSON.stringify(allBlogData));
        swal("Good!","blog created succesfully!","success");
        blogForm.reset("");
        getblogData();
    }
    //upload blog image
    allbInput[2].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allbInput[2].files[0]);
        freader.onload=(e)=>{
             url=e.target.result;
        }
    } 
    //start read blog
    let blogList=document.querySelector(".blog-list");
    const getblogData=()=>{
        blogList.innerHTML="";
        allBlogData.forEach((data,index)=>{
            let dataS=JSON.stringify(data);
            let finaldata=dataS.replace(/"/g,"'");
            blogList.innerHTML+=`
                  
             <tr>
                    <td>${index+1}</td>
                    <td class="text-nowrap"><img src="${data.blogPic}" width="50"/></td>
                    <td class="text-nowrap">${data.blogName}</td>
                    <td class="text-nowrap">${data.cateogry}</td>
                    <td>${data.discription}</td>
                    <td class="text-nowrap">${formatDate(data.createdAt)}</td>
                    <td class="text-nowrap">
                        <button class="bg-danger btn text-white del-btn" index="${index}"><i class="fa fa-trash"></i></button>
                        <button class="bg-info text-white btn edit-btn" index="${index}" data="${finaldata}"><i class="fa fa-edit"></i></button>
                    </td>
                </tr>
            
            `;
        })

        //delete blog coding
        let bBtn=blogList.querySelectorAll(".del-btn");
        for(let btn of bBtn){
            btn.onclick=()=>{
                index=btn.getAttribute("index");
                swal({
                    title: "Are you sure?",
                    text: "Once deleted, you will not be able to recover this blog!",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                  })
                  .then((willDelete) => {
                    if (willDelete) {
                      allBlogData.splice(index,1);
                      localStorage.setItem(User+"__allBlogData",JSON.stringify(allBlogData));
                      getblogData();
                      swal("Poof! Your blog has been deleted!", {
                        icon: "success",
                      });
                    } else {
                      swal("Your blog is safe!");
                    }
                  });
            }
        }

        //start blog update coding
        let Ebtn=blogList.querySelectorAll(".edit-btn");
        let bTN=blogForm.querySelectorAll("BUTTON");
        for(let btn of Ebtn){
            btn.onclick=()=>{
                index=btn.getAttribute("index");
                dataStr=btn.getAttribute("data");
                let finaldata=dataStr.replace(/'/g,'"');
                let data=JSON.parse(finaldata);
                bTN[0].disabled=true;
                bTN[1].disabled=false;
                catSelect.value=data.cateogry;
                allbInput[0].value=data.blogName;
                allbInput[1].value=data.discription;
                url=data.blogPic;
                bTN[1].onclick=()=>{
                    var data={
                        createdAt:new Date(),
                        cateogry:catSelect.value,
                        blogName:allbInput[0].value,
                        discription:allbInput[1].value,
                        blogPic:url==="" ? "user1.png" : url,
                    }
                     allBlogData[index]=data
                     localStorage.setItem(User+"__allBlogData",JSON.stringify(allBlogData));
                     swal("Good!","blog updated succesfully!","success");
                     blogForm.reset("");
                     getblogData();
                     bTN[0].disabled=false;
                     bTN[1].disabled=true;
                }
            }

        }
    }
    getblogData();

   let Bsearch=document.querySelector("#Bsearch");
   Bsearch.oninput=()=>{
    search();
   } 
   const search=()=>{
     value=Bsearch.value.toLowerCase();
     let tr=blogList.querySelectorAll("TR");
     let i;
     for(i=0;i<tr.length;i++){
        allTd=tr[i].querySelectorAll("TD");
        blogName=allTd[2].innerHTML;
        cat=allTd[3].innerHTML;
        if(blogName.toLowerCase().indexOf(value)!=-1){
            tr[i].style.display="";
        }
        else if(cat.toLowerCase().indexOf(value)!=-1){
            tr[i].style.display="";
        }
        else{
            tr[i].style.display="none";
        }
     }
   }
}


//start profile save coding
let allProfileData=[];
allProfileData=fetchDataFunc(User+"__allProfileData");
const profileSave=()=>{
   let url="";
   let profileForm=document.querySelector(".profile-form");
   let allPInput=profileForm.querySelectorAll("INPUT");
   let ptextArea=document.querySelector("textarea");
   let closeBtn=document.querySelector(".close_btn");
   profileForm.onsubmit=(e)=>{
          e.preventDefault();
          let data={
            createdAt:new Date(),
            Education:ptextArea.value,
            Name:allPInput[0].value,
            Mobile:allPInput[1].value,
            Email:allPInput[2].value,
            Address:allPInput[3].value,
            Skill:allPInput[4].value,
            Dob:allPInput[6].value,
            profile:url==="" ? "user1.png" : url,
          }
          allProfileData.push(data);
          localStorage.setItem(User+"__allProfileData",JSON.stringify(allProfileData));
          swal("Good","profile creadted succesfully","success");
          profileForm.reset("");
          closeBtn.click();
   }
   //upload image coding
   allPInput[5].onchange=()=>{
    let freader=new FileReader();
    freader.readAsDataURL(allPInput[5].files[0]);
    freader.onload=(e)=>{
        url=e.target.result;
    }
   }
}

const profileView=()=>{
    let profileList=document.querySelector(".profile-box");
    let url="";
    //let allProfileData=[];
    //allProfileData=fetchDataFunc(User+"__allProfileData");
    const getProfileData=()=>{
        profileList.innerHTML="";
        allProfileData.forEach((data,index)=>{
            let dataStr=JSON.stringify(data);
            let finaldata=dataStr.replace(/"/g,"'");
           profileList.innerHTML+=`
           
             <div class="col-sm-2"></div>      
           <div class="col-sm-3 shadow p-3">
            <img src="${data.profile}" alt="" width="100" style="margin-left: 30%;">
           </div>
        <div class="col-md-5 shadow text-center p-3">
            <h2 class="text-center mt-2 fw-bold">presonal Detail</h2>
            <hr>
            <b>Name</b>:-<span>${data.Name}</span><br><br>
            <b>Mobile</b>:-<span>${data.Mobile}</span><br><br>
            <b>Email</b>:-<span>${data.Email}</span><br><br>
            <b>Address</b>:-<span>${data.Address}</span><br><br>
            <b>Education</b>:-<span>${data.Education}</span><br><br>
            <b>Skill</b>:-<span>${data.Skill}</span><br><br>
            <b>DOB</b>:-<span>${data.Dob}</span><br><br>
             <b>Created date</b>:-<span>${formatDate(data.createdAt)}</span><br><br>
            <button class="btn btn-danger text-white fw-bold del-btn" index="${index}"><i class="fa fa-trash"></i>Delete</button>
            <button class="btn btn-info text-white fw-bold edit-btn" index="${index}" data="${finaldata}"><i class="fa fa-edit"></i>Edit</button>
         </div>
           <div class="col-sm-2"></div>
           
           `;
        })
        //delete coding
        let pdBtn=profileList.querySelectorAll(".del-btn");
        for(let btn of pdBtn){
           btn.onclick=()=>{
            index=btn.getAttribute("index");
            swal({
                title: "Are you sure?",
                text: "Once deleted, you will not be able to recover this profile!",
                icon: "warning",
                buttons: true,
                dangerMode: true,
              })
              .then((willDelete) => {
                if (willDelete) {
                  allProfileData.splice(index,1);
                  localStorage.setItem(User+"__allProfileData",JSON.stringify(allProfileData));
                  getProfileData();
                  swal("Poof! Your profile has been deleted!", {
                    icon: "success",
                  });
                } else {
                  swal("Your profile is safe!");
                }
              });
           }
        }

        //edit coding
        let pEBtn=profileList.querySelectorAll(".edit-btn");
        let modalBtn=document.querySelector(".model-btn");
        let updateForm=document.querySelector(".update-form");
        updateForm.onsubmit=(e)=>{
            e.preventDefault();
        }
        let allPInput=updateForm.querySelectorAll("INPUT");
        let ptextArea=document.querySelector("textarea");
        let FButton=updateForm.querySelector("BUTTON");
        let mcloseBtn=document.querySelector(".m_close_btn");
        for(let btn of pEBtn){
            btn.onclick=()=>{
                index=btn.getAttribute("index");
                dataStr=btn.getAttribute("data");
                let finaldata=dataStr.replace(/'/g,'"');
                let data=JSON.parse(finaldata);
                allPInput[0].value=data.Name;
                allPInput[1].value=data.Mobile;
                allPInput[2].value=data.Email;
                allPInput[3].value=data.Address;
                ptextArea.value=data.Education;
                allPInput[4].value=data.Skill;
                url=data.profile;
                console.log(url);
                allPInput[6].value=data.Dob;
                modalBtn.click();
                FButton.onclick=()=>{
                    var datal={
                        createdAt:new Date(),
                        Education:ptextArea.value,
                        Name:allPInput[0].value,
                        Mobile:allPInput[1].value,
                        Email:allPInput[2].value,
                        Address:allPInput[3].value,
                        Skill:allPInput[4].value,
                        Dob:allPInput[6].value,
                        profile:url==="" ? "user1.png" : url,
                      }
                       allProfileData[index]=datal;
                       localStorage.setItem(User+"__allProfileData",JSON.stringify(allProfileData));
                       swal("Good","profile updated succesfully","success");
                       updateForm.reset("");
                       mcloseBtn.click();
                       getProfileData();
                }
            }
        }
    }
    getProfileData();
}
let allBlogData=[];
allBlogData=fetchDataFunc(User+"__allBlogData");
let blog_data=document.querySelector(".blog-info");
const blogdata=()=>{
    blog_data.innerHTML="";
    allBlogData.forEach((data,index)=>{
        blog_data.innerHTML+=`
           
 <div class="col-md-3 blog-data">
            <div class="card shadow">
                <img src="${data.blogPic}" alt="" class="w-100" height="170px">
                <b class="text-center">Name:-<span>${data.cateogry}</span></b>
                <p class="text-center">${data.discription}</p>
                <b class="text-center">CreatedAt</b>
                <p class="text-center">${formatDate(data.createdAt)}</p>
            </div>
        </div>
        `;
    })
}
blogdata();

let hsearch=document.querySelector("#hSearch");
hsearch.oninput=()=>{
    homeSearch();
}
const homeSearch=()=>{
    let value=hsearch.value.toLowerCase();
    let elemet=blog_data.querySelectorAll("b");
    console.log(elemet);
    let i;
    for(i=0;i<elemet.length;i++){
        allSpan=elemet[i].querySelectorAll("span");
        bname=allSpan[1].innerHTML;
        if(bname.toLowerCase().indexOf(value)!=-1){
            elemet[i].style.display="";
        }
        else{
            elemet[i].style.display="none";
        }
    }
}

const createProductFunc=()=>{
    let ProductForm=document.querySelector(".product-form");
    let allProductInput=ProductForm.querySelectorAll("INPUT");
    let TextArea=ProductForm.querySelector("textarea");
    let ProductSelect=ProductForm.querySelectorAll("select");
    let url="";
    let thumb="";
    let icon="";
    let right="";
    let left="";
    let Top="";
    let allProductData=[];
    allProductData=fetchDataFunc(User+"__allProductData");
    let allCatData=[];
    allCatData=fetchDataFunc(User+"__allCatData");
    let allBlogData=[];
    allBlogData=fetchDataFunc(User+"__allBlogData");
    for(let data of allCatData){
        ProductSelect[0].innerHTML+=`
           <option>${data.cateogry}</option>
        
         `
    }
    for(let data of allBlogData){
        ProductSelect[1].innerHTML+=`
           <option>${data.blogName}</option>
         `
    }
  let countText=document.querySelector('#count-text');
  TextArea.oninput=()=>{
    let countdata=TextArea.value.length;
    countText.innerHTML=countdata;
  }
    ProductForm.onsubmit=(e)=>{
        e.preventDefault();
        let data={
           description:TextArea.value,
           Cateogry:ProductSelect[0].value,
           Blog:ProductSelect[1].value,
           Quantity:allProductInput[1].value,
           Amount:allProductInput[2].value, 
           product_image:url==""? "user1.png" : url,
           Thumb:thumb=="" ? "user1.png" :thumb,
           Icon:icon=="" ? "user1.png" : icon,
           Right:right=="" ? "user1.png" : right,
           Left:left=="" ? "user1.png" : left,
           TOp:Top=="" ? "user1.png" : Top,
        }
        allProductData.push(data);
        localStorage.setItem(User+"__allProductData",JSON.stringify(allProductData));
        swal('Good Gob','product created succesfully','success');
        getProductData();
        ProductForm.reset('');
    }
    //product image
    allProductInput[0].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allProductInput[0].files[0]);
        freader.onload=(e)=>{
            url=e.target.result;
            
        }
    }
    allProductInput[3].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allProductInput[3].files[0]);
        freader.onload=(e)=>{
            thumb=e.target.result;
            
        }
    }
    allProductInput[4].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allProductInput[4].files[0]);
        freader.onload=(e)=>{
            icon=e.target.result;
            
        }
    }
    allProductInput[5].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allProductInput[5].files[0]);
        freader.onload=(e)=>{
            right=e.target.result;
          
        }
    }
    allProductInput[6].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allProductInput[6].files[0]);
        freader.onload=(e)=>{
            left=e.target.result;
          
        }
    }
    allProductInput[7].onchange=()=>{
        let freader=new FileReader();
        freader.readAsDataURL(allProductInput[7].files[0]);
        freader.onload=(e)=>{
            Top=e.target.result;
            
        }
    }

    //read
    let productList=document.querySelector(".productList");
    const getProductData=()=>{
        productList.innerHTML="";
        allProductData.forEach((data,index)=>{
            let dataStr=JSON.stringify(data);
            let finaldata=dataStr.replace(/"/g,"'");
            productList.innerHTML+=`
            
                      


             <tr>
                        <td>${index+1}</td>
                        <td class="text-nowrap">${data.Cateogry}</td>
                        <td class="text-nowrap">${data.Blog}</td>
                        <td class="text-nowrap">${data.description}</td>
                        <td class="text-nowrap"><img src="${data.product_image}" alt="" width="50"></td>
                        <td class="text-nowrap"><img src="${data.Thumb}" alt="" width="50"></td>
                        <td class="text-nowrap"><img src="${data.Icon}" alt="" width="50"></td>
                        <td class="text-nowrap"><img src="${data.Right}" alt="" width="50"></td>
                        <td class="text-nowrap"><img src="${data.Left}" alt="" width="50"></td>
                         <td class="text-nowrap"><img src="${data.TOp}" alt="" width="50"></td>
                        <td class="text-nowrap">${data.Amount}</td>
                        <td class="text-nowrap">${data.Quantity}</td>
                        <td class="text-nowrap">
                            <button class="btn btn-danger del-btn" index="${index}"><i class="fa fa-trash"></i></button>
                            <button class="btn btn-info edit-btn" index="${index}" data="${finaldata}"><i class="fa fa-edit mx-2"></i></button>
                        </td>
                    </tr>
            `
        })
        Action();
    }
    const Action=()=>{
        let allDelBtn=productList.querySelectorAll(".del-btn");
        for(let btn of allDelBtn){
            btn.onclick=()=>{
                index=btn.getAttribute('index');
                swal({
                    title: "Are you sure?",
                    text: "Once deleted, you will not be able to recover this Product!",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                  })
                  .then((willDelete) => {
                    if (willDelete) {
                      allProductData.splice(index,1);
                      localStorage.setItem(User+"__allProductData",JSON.stringify(allProductData));
                      getProductData();
                      swal("Poof! Your Product has been deleted!", {
                        icon: "success",
                      });
                    } else {
                      swal("Your Product is safe!");
                    }
                  });
            }
        }

        //edit
        let allEditBtn=productList.querySelectorAll(".edit-btn");
        allBtn=ProductForm.querySelectorAll("BUTTON");
        for(let btn of allEditBtn){
            btn.onclick=()=>{
                index=btn.getAttribute('index');
                let dataStr=btn.getAttribute("data");
                let finaldata=dataStr.replace(/'/g,'"');
                let data=JSON.parse(finaldata);
                ProductSelect[0].value=data.Cateogry;
                ProductSelect[1].value=data.Blog;
                url=data.product_image;
                thumb=data.Thumb;
                icon=data.Icon;
                right=data.Right;
                left=data.Left;
                Top=data.TOp;
                TextArea.value=data.description;
                allProductInput[1].value=data.Quantity;
                allProductInput[2].value=data.Amount;
                allBtn[0].disabled=true;
                allBtn[1].disabled=false;
                allBtn[1].onclick=()=>{
                    var data={
                        description:TextArea.value,
                        Cateogry:ProductSelect[0].value,
                        Blog:ProductSelect[1].value,
                        Quantity:allProductInput[1].value,
                        Amount:allProductInput[2].value, 
                        product_image:url==""? "user1.png" : url,
                        Thumb:thumb=="" ? "user1.png" :thumb,
                        Icon:icon=="" ? "user1.png" : icon,
                        Right:right=="" ? "user1.png" : right,
                        Left:left=="" ? "user1.png" : left,
                        TOp:Top=="" ? "user1.png" : Top,
                     }
                     allProductData[index]=data
                     localStorage.setItem(User+"__allProductData",JSON.stringify(allProductData));
                     swal('Good Gob','product Updated succesfully','success');
                     getProductData();
                     ProductForm.reset('');
                     allBtn[0].disabled=false;
                     allBtn[1].disabled=true;
                }
            }
        }
    }
    getProductData();
}

