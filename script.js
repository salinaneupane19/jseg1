function findselect(event){
    event.preventDefault();
    let options=document.querySelectorAll(".facultyoption");
    // console.log(options);
    options.forEach(option => {
    // console.log(option);
    if(option.selected){
        console.log(option.value);
    }
        
    });
}