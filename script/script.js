let ProductName=document.getElementById('productName');
let ProductPrice=document.getElementById('productPrice');
let ProductCategory=document.getElementById('productCategory');
let Desc=document.getElementById('Desc');
let ProductContainer;
let AddProduct=document.getElementById('btnadd');
let update;
let mood='Add Product';

AddProduct.addEventListener("click", function(e){
   ProductName.setCustomValidity("");
   ProductPrice.setCustomValidity("");
   ProductCategory.setCustomValidity("");
   if(ProductName.value.trim() === ""){
    ProductName.setCustomValidity("ارجو كتابة اسم المنتج");
    ProductName.reportValidity();
   }else if(ProductPrice.value.trim() === ""){
    ProductPrice.setCustomValidity("ارجو كتابة سعر المنتج");
    ProductPrice.reportValidity();
   }else if(ProductCategory.value.trim() === ""){
    ProductCategory.setCustomValidity("ارجو كتابة نوع المنتج");
    ProductCategory.reportValidity();
   }
    else{
    localStorage.setItem("addProduct","true");
    alert("تمت الإضافة بنجاح!");
    Add();
   }

});

if(localStorage.getItem('addProduct') == null){
    ProductContainer=[];
}else{
    ProductContainer=JSON.parse(localStorage.getItem('addProduct'));
    tableProduct();
}

function Add(){
    let Product=
    {
        Name:ProductName.value,
        price:ProductPrice.value,
        category:ProductCategory.value,
        desc:Desc.value
    }
    if(mood == 'Add Product'){
        ProductContainer.push(Product);
    }else{
        ProductContainer[update]=Product;
        AddProduct.innerHTML="Add Product";
       
    }
    localStorage.setItem('addProduct',JSON.stringify(ProductContainer));
    ClearForm();
     tableProduct();
    AddProduct.innerHTML=('Add Product');
    
}

function ClearForm(){
    ProductName.value="";
    ProductPrice.value="";
    ProductCategory.value="";
    Desc.value="";
}

function tableProduct(){
    let cartona=``;
    for(let i=0; i<ProductContainer.length; i++)
    {
        cartona +=` <tr>
                        <td>${i+1}</td>
                        <td>${ProductContainer[i].Name}</td>
                        <td>${ProductContainer[i].price}</td>
                        <td>${ProductContainer[i].category}</td>
                        <td>${ProductContainer[i].desc}</td>
                        <td><button onclick="Update(`+i+`);" class="btn btn-outline-warning">update</button> </td>
                        <td><button onclick="deleteProduct(`+i+`);" class="btn btn-outline-danger">delete</button></td>
                    </tr>
                    `
    }
    document.getElementById('tbody').innerHTML=cartona;
}

function deleteProduct(i){
ProductContainer.splice(i,1);
localStorage.setItem('addProduct',JSON.stringify(ProductContainer));
tableProduct();
}

function Update(id){
    update=id;
    ProductName.value=ProductContainer[id].Name;
    ProductPrice.value=ProductContainer[id].price;
    ProductCategory.value=ProductContainer[id].category;
    Desc.value=ProductContainer[id].desc;
    AddProduct.innerHTML='Update';
    mood='update';
}

function searsh(searshItem){
let cartona=``;
for(let i=0; i<ProductContainer.length;i++){
    if(ProductContainer[i].Name.toLowerCase().includes(searshItem.toLowerCase()) == true)
    {
        cartona +=`
        <tr>
                        <td>${i+1}</td>
                        <td>${ProductContainer[i].Name}</td>
                        <td>${ProductContainer[i].price}</td>
                        <td>${ProductContainer[i].category}</td>
                        <td>${ProductContainer[i].desc}</td>
                        <td><button onclick="Update(`+i+`);" class="btn btn-outline-warning">update</button> </td>
                        <td><button onclick="deleteProduct(`+i+`);" class="btn btn-outline-danger">delete</button></td>
                    </tr>
        `
    }
}
document.getElementById('tbody').innerHTML=cartona;
}
