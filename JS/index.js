

//* HTML ELEMENTS

var productNameInput= document.getElementById("productNameInput");
var productCategoriesSelect=document.getElementById("productCategoriesSelect");
var productPriceInput=document.getElementById("productPriceInput");
var productDescriptionInput=document.getElementById("productDescriptionInput");
var productImageInput=document.getElementById("productImageInput");
var cardContainer= document.getElementById("cardContainer");
var searchProduct=document.getElementById("searchProduct");
var updateProductButton=document.getElementById("updateProductButton");
var addProductButton=document.getElementById("addProductButton");
var darkModeIcon=document.getElementById("darkModeIcon");
var lightModeIcon=document.getElementById("lightModeIcon");

//*Variables

var productList= JSON.parse(localStorage.getItem("productList")) || [];
displayProductList();
var updateIndex;

var NameValidation=/^[A-Za-z0-9]{3,20}$/;
var PriceValidation=/^([1-9]|[1-9][0-9]|(100))$/;
var DescriptionValidation=/^[a-zA-Z0-9 ]{10,}$/;

//*Functions 
//TODO DarkMode Function
darkModeIcon.addEventListener("click",function(){
  document.documentElement.setAttribute("data-bs-theme","dark");
  darkModeIcon.classList.add("d-none");
  lightModeIcon.classList.remove("d-none");
})

//TODO LightMode Function
lightModeIcon.addEventListener("click",function(){
  document.documentElement.setAttribute("data-bs-theme","light");
  lightModeIcon.classList.add("d-none");
  darkModeIcon.classList.remove("d-none");
})

//TODO AddProduct Method

function addProduct(){

  if(
    validateForm(NameValidation,productNameInput)
     && validateForm(PriceValidation,productPriceInput  ) 
    && validateForm(DescriptionValidation,productDescriptionInput)
     && validateSelect(productCategoriesSelect)
     && validateImage(productImageInput)
    ){

   var product={
  name:productNameInput.value,
  category:productCategoriesSelect.value,
  price:productPriceInput.value,
  description:productDescriptionInput.value,
  imagePath:productImageInput.files[0].name,
 }
 console.log("category value"+product.category);
 
 productList.push(product);
 localStorage.setItem("productList",JSON.stringify(productList));
 clearForm();

displayProduct(productList.length-1);

}

else{
 Swal.fire("Please Enter a Valid Data");
}

 
}


//TODO Dispaly Method

function displayProduct(index){

  var Cart=`  <div class="col-sm-6 col-md-4 col-xl-3 ">
        <div class="product-card rounded-2 overflow-hidden ">
          <img src="./images/${productList[index].imagePath}">
           
          <div class="product-info p-2">
            <div class="name-price d-flex justify-content-between align-content-center">
              <h5>${productList[index].name}</h5>
              <h5>${productList[index].price} $</h5>
            </div>

            <div class="category"><i class="fa-solid fa-tags"></i> <span>${productList[index].category}</span></div>

            <p class="description">${productList[index].description}</p>
            <button class="btn btn-warning" onclick="getProductInfo(${index})">Update</button>
            <button class="btn btn-danger" onclick="deleteProduct(${index})">Delete</button>

          </div>
        </div>`

        cardContainer.innerHTML+=Cart;


}


//TODO Display List Function 

function displayProductList(){
   cardContainer.innerHTML=""
  for(var i=0 ;i<productList.length;i++){
    displayProduct(i);
  }
}


//TODO ClearForm Function

function clearForm(){
  productNameInput.value="";
  productDescriptionInput.value="";
  productPriceInput.value="";
  productCategoriesSelect.value="";
  productImageInput.value="";

}


//TODO DeleteProduct Function 

function deleteProduct(index){
Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
     productList.splice(index,1);
  localStorage.setItem("productList",JSON.stringify(productList));
  displayProductList();
  console.log(`deleted product${index+1}`)
    Swal.fire({
      
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
 
}


//TODO SearchProduct Function

function searchProducts(){
   cardContainer.innerHTML="";
   let found=false;
for(var i=0 ;i<productList.length ;i++){
  if(productList[i].name.toLowerCase().includes((searchProduct.value).toLowerCase())){
    displayProduct(i);
    found=true;
  }
}

if(!found){
    cardContainer.innerHTML = "<p class='text-center text-danger'>No products found match </p>";
}
}


//TODO UpdateProduct Function
function getProductInfo(index){

  updateIndex=index;
  productNameInput.value= productList[index].name;
  productCategoriesSelect.value=productList[index].category;
  productPriceInput.value=productList[index].price;
  productDescriptionInput.value=productList[index].description;

  //* Change Button(Hide Add ) (show Update)
updateProductButton.classList.remove("d-none");
addProductButton.classList.add("d-none");

}

function updateProduct(){
    if(
    validateForm(NameValidation,productNameInput)
     && validateForm(PriceValidation,productPriceInput  ) 
    && validateForm(DescriptionValidation,productDescriptionInput)
     && validateSelect(productCategoriesSelect)
     && validateImage(productImageInput)
    ){
      Swal.fire({
  position: "center",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});
  productList[updateIndex].name=  productNameInput.value;
  productList[updateIndex].category= productCategoriesSelect.value;
  productList[updateIndex].price= productPriceInput.value;
  productList[updateIndex].description= productDescriptionInput.value;

  if(productImageInput.files.length>0){
    productList[updateIndex].imagePath=productImageInput.files[0].name;
  }

  localStorage.setItem("productList",JSON.stringify(productList))

  displayProductList();

  //* Change Button(show Add ) (hide Update)
    updateProductButton.classList.add("d-none");
    addProductButton.classList.remove("d-none");

   clearForm();}
}

//TODO Validate Form Function
function validateForm(regx,element){
  if(regx.test(element.value)){
      element.nextElementSibling.nextElementSibling.classList.add("d-none");
 element.classList.add("is-valid");
 element.classList.remove("is-invalid");
 return true;


  }else{
    element.nextElementSibling.nextElementSibling.classList.remove("d-none");
     element.classList.add("is-invalid");
      element.classList.remove("is-valid");
   return false;

  }

}

function validateSelect(element){
  if(element.value==="" || element.value===null){
     element.classList.add("is-invalid");
     element.classList.remove("is-valid");
    element.nextElementSibling.nextElementSibling.classList.remove("d-none");
    return false;
  } else {
    element.nextElementSibling.nextElementSibling.classList.add("d-none");
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    return true;
  }
}


function validateImage(element){
  if(element.files.length>0){
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
    return true;
  } else{
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
       element.nextElementSibling.classList.remove("d-none");
    return false;
  }

}



