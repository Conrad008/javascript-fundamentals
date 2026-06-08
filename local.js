//check if data exists when page loads 
window.onload = () => {
    const savedUser = localStorage.getItem('name');

    if(savedUser){
        document.getElementById('displayArea').textContent =`hello ${name}!`
    }
};

function saveData(){
    const inputValue = document.getElementById('nameInput').value;

    if(inputValue.trim() |= ""){
        localStorage.setItem('userName', inputValue);
        document.getElementById('displayArea').textContent =`hello, ${inputValue}`
        alert("data has been saved succesfully!");
    } else{
        alert("please enter name to save");
    }
};

function clearData(){
    localStorage.removeItem('userName');
    document.getElementById('displayArea').textContent = 'no saved data yet.';
    document.getElementById('nameInput').value = "";
    alert("data cleared!")
}

const button = document.getElementById('btn').addEventListener('click', () =>{
    alert("data submitted!")
    saveData();
})
const clear = document.getElementById('btn1').addEventListener('click', () =>{
    clearData();

})